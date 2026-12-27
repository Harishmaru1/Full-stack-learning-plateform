export function execute(
  mode: string,
  code: string,
  tests?: unknown,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./runner.ts", import.meta.url), {
      type: "module",
    });
    const close = () => {
      clearTimeout(id);
      worker.terminate();
    };
    const id = setTimeout(() => {
      close();
      reject(Error("Execution timed out"));
    }, 7000);
    worker.onmessage = ({ data }) => {
      close();
      data.error ? reject(Error(data.error)) : resolve(data.result);
    };
    worker.onerror = (e) => {
      close();
      reject(Error(e.message || "Worker failed"));
    };
    worker.postMessage({ mode, code, tests });
  });
}
