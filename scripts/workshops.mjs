import { kit, loginKit } from "../src/kits.ts";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { once } from "node:events";
import { build } from "vite";
import assert from "node:assert/strict";
const root = await fs.mkdtemp(path.resolve(".workshop-test-"));
try {
  for (let i = 10; i < 30; i++) {
    const files = i === 17 ? loginKit() : kit(i, "Test");
    const cwd = path.join(root, String(i));
    await fs.mkdir(cwd);
    for (const [name, data] of Object.entries(files))
      await fs.writeFile(path.join(cwd, name), data);
    if (i !== 17)
      await build({ root: cwd, configFile: false, logLevel: "error" });
    if (!files["server.js"]) continue;
    const child = spawn(process.execPath, ["server.js"], {
      cwd,
      env: { ...process.env, MYSQL_URL: "", MONGO_URI: "" },
      windowsHide: true,
    });
    try {
      let error = "";
      child.stderr.on("data", (x) => (error += x));
      const ready = await Promise.race([
        once(child.stdout, "data").then(([x]) => x.toString()),
        once(child, "exit").then(() => {
          throw Error(error);
        }),
      ]);
      const base = "http://127.0.0.1:3000";
      if (i === 17) {
        const answer = await fetch(base + "/session", {
          method: "POST",
          body: new URLSearchParams({
            password: ready.trim().split(" ").at(-1),
          }),
          headers: { origin: base },
          redirect: "manual",
        });
        assert.equal(answer.status, 303);
        const session = await fetch(base, {
          headers: { cookie: answer.headers.get("set-cookie").split(";")[0] },
        });
        assert.match(await session.text(), /Signed in/);
      } else {
        const { resource, seed } = JSON.parse(files["config.json"]);
        assert.equal((await fetch(base)).status, 200);
        const url = base + "/api/" + resource;
        const rows = await (await fetch(url)).json();
        assert.deepEqual(rows, seed);
        const call = (method, endpoint, data) =>
          fetch(endpoint, {
            method,
            headers: { "Content-type": "application/json" },
            body: JSON.stringify(data),
          });
        const body = { ...rows[0] };
        body[Object.keys(body)[2]] += "2";
        const post = await call("POST", url, body);
        assert.equal(post.status, 200, resource);
        if (resource === "bookings")
          assert.equal((await call("POST", url, body)).status, 409);
        const added = (await (await fetch(url)).json()).at(-1);
        assert.notEqual(added.id, body.id);
        assert.equal(
          (await call("PUT", url + "/" + added.id, body)).status,
          200,
        );
        assert.equal((await call("DELETE", url + "/" + added.id)).status, 200);
        assert.deepEqual(await (await fetch(url)).json(), seed);
      }
    } finally {
      if (child.exitCode === null) {
        const end = once(child, "exit");
        child.kill();
        await end;
      }
    }
  }
  console.log(
    "19 React builds, 13 local Express CRUD services and session demo passed.",
  );
} finally {
  if (
    path.dirname(root) === process.cwd() &&
    path.basename(root).startsWith(".workshop-test-")
  )
    await fs.rm(root, { recursive: true, force: true, maxRetries: 3 });
}
