import { kit, loginKit } from "./kits";
export const projects =
  `Personal Portfolio|Show your work, biography and contact links in a responsive page.|अपने काम, परिचय और संपर्क को अलग screen पर दिखाएँ।|HTML · CSS|Profile → skills → featured work → contact|Add an accessible project filter and keyboard navigation.|Project filter और keyboard से चलने की सुविधा जोड़ें।
Responsive Landing Page|Build a product hero, pricing and FAQ.|Product का परिचय, कीमत और सवाल बनाएँ।|HTML · CSS|Hero → benefits → pricing → sign-up|Compare stacked phone layouts with a three-column desktop view.|Phone पर एक और desktop पर तीन columns बनाएँ।
Calculator|Compute two numbers with four arithmetic operators.|दो संख्याओं पर चार गणित के काम करें।|JavaScript|Input A + operator + Input B → result|Handle zero division and decimal rounding.|शून्य से भाग और दशमलव संभालें।
To-Do Application|Add tasks, toggle completion and delete finished work.|काम जोड़ें, पूरा करें और हटाएँ।|DOM · JavaScript|Task(id, title, completed)|Persist tasks in localStorage and filter by completion.|काम localStorage में रखें और पूरे काम छाँटें।
Digital Clock|Display local time with a live update every second.|हर सेकंड स्थानीय समय दिखाएँ।|Date · JavaScript|Date → format → update|Use Intl.DateTimeFormat to switch time zones.|Intl.DateTimeFormat से समय क्षेत्र बदलें।
Weather Application|Show a city forecast and handle unknown cities.|शहर का मौसम दिखाएँ और गलत शहर संभालें।|Fetch · JavaScript|City → coordinates → forecast|Replace sample readings with a weather API and handle offline errors.|नमूने की जगह weather API लगाएँ और network गलती संभालें।
Quiz Application|Present questions, record selections and score the round.|सवाल दिखाएँ, जवाब रखें और अंक दें।|JavaScript|Question(prompt, choices, answer) → attempt|Add a countdown and show explanations for mistakes.|समय सीमा और गलत जवाब का कारण दें।
Expense Tracker|Track expenses and calculate a running total.|खर्च लिखें और कुल जोड़ दिखाएँ।|Forms · JavaScript|Expense(id, title, amount) → total|Group expenses by month and store amounts in paise.|महीने से खर्च जोड़ें और पैसे में रकम रखें।
Notes Application|Create and remove short notes.|छोटे नोट्स बनाएँ और हटाएँ।|DOM · Storage|Note(id, body, updatedAt)|Save revisions and add full-text search.|बदलाव रखें और खोज जोड़ें।
Password Generator|Generate random strings from a chosen alphabet.|दिए अक्षरों से अचानक चुनी string बनाएँ।|Web Crypto|Length → random bytes → characters|Add a length selector and copy action.|लंबाई और copy का विकल्प दें।
React Movie Explorer|Search movie titles and display results.|फिल्म का नाम खोजकर नतीजे दिखाएँ।|React · Fetch|Search → GET /movies?q= → MovieCard|Use a debounced query and cancel stale requests.|Debounce लगाएँ और पुरानी requests रोकें।
Recipe Finder|Match recipes with available ingredients.|सामान से बनने वाली recipe खोजें।|React · API|Ingredient → Recipe(id, title, ingredients)|Add ingredient exclusions and saved recipes.|हटाए जाने वाले सामान और पसंदीदा recipe रखें।
Shopping Cart|Add product prices and calculate a subtotal.|सामान की कीमत जोड़कर कुल रकम दिखाएँ।|React · Context|Product → CartItem(productId, qty) → total|Change quantities and validate inventory at checkout.|संख्या बदलें और checkout में stock जाँचें।
Blog Frontend|Create a list of posts and individual reading pages.|लेखों की list और पढ़ने के pages बनाएँ।|React · Router|Post(slug, title, body) → /posts/:slug|Build a nested router with missing-post handling.|Nested router में गायब लेख संभालें।
Job Search Application|Filter roles by title, location or skill.|नाम, जगह या skill से नौकरी खोजें।|React · API|GET /jobs?query= → JobCard|Store filters in the URL for shareable searches.|खोज साझा करने के लिए filter URL में रखें।
Admin Dashboard|Summarize sales records and show activity.|बिक्री का सार और काम दिखाएँ।|React · Charts|GET /reports → totals → chart|Add date-range filters and permission checks.|तारीख से छाँटें और अनुमति जाँचें।
URL Shortener|Map a short code to a destination URL.|छोटे code को पूरे URL से जोड़ें।|Express · MongoDB|POST /links → Link(code, url) → GET /:code|Reject non-web schemes and handle code collisions.|गलत scheme और दोहराते code रोकें।
Authentication System|Model signed-out and signed-in screens.|Login से पहले और बाद की screen बनाएँ।|Node.js · Express|POST /session → user → DELETE /session|Use a maintained authentication provider and verify server sessions.|भरोसेमंद login provider लगाएँ और server पर session जाँचें।
Student Management System|Register students and list enrollments.|छात्र जोड़कर नामांकन दिखाएँ।|Express · MySQL|students(id,name) ↔ enrollment ↔ courses|Enforce a unique student and course pair.|एक ही छात्र और course की जोड़ी दोबारा न लें।
Inventory Management System|Track product stock as units move.|सामान के आने जाने पर बची संख्या दिखाएँ।|Node.js · MySQL|SKU → movements(id, sku, delta) → balance|Wrap stock changes in a transaction and reject negative balances.|Transaction में बदलाव करें और ऋण stock रोकें।
MERN E-Commerce Platform|Create a catalog, cart and order history.|सामान, cart और पुराने orders बनाएँ।|MERN|GET /products → POST /orders → Order(user,items,status)|Recalculate prices on the server before reserving stock.|Stock रोकने से पहले server पर कीमत फिर निकालें।
Real-Time Chat Application|Post messages in rooms and keep a timeline.|अलग कमरों में messages भेजें और क्रम रखें।|MERN · WebSocket|Room → Message(room,user,text,time) → subscribers|Broadcast to authorized sockets and deduplicate reconnected messages.|जुड़े सही users को भेजें और दोहराए messages हटाएँ।
Social Media Platform|Publish posts and manage a feed.|पोस्ट डालें और feed दिखाएँ।|MERN|User → Post(author,body) → Comment|Add cursor pagination and check ownership on edit.|Cursor से pages और बदलाव पर मालिक जाँचें।
Learning Management System|Organize course lessons and completion state.|कोर्स के पाठ और प्रगति रखें।|MERN|Course → Lesson → Progress(user,lesson)|Make completing the same lesson twice safe.|एक पाठ दो बार पूरा करने पर अंक न बढ़ें।
Job Portal|Publish job openings and collect applications.|नौकरी डालें और आवेदन लें।|MERN|Company → Job → Application(job,candidate)|Separate recruiter and candidate permissions.|भर्ती और आवेदन की अनुमति अलग रखें।
Hospital Appointment System|Reserve fictional appointment slots without collisions.|नमूने के समय में बिना टकराव booking लें।|React · MySQL|Doctor → Slot → Booking(slotId)|Use a unique slot constraint and test simultaneous requests with synthetic data.|Unique slot रखें और नकली data से एक साथ जाँचें।
Food Ordering Platform|Create a menu cart and follow an order through delivery.|Menu से सामान चुनें और delivery तक order देखें।|MERN|MenuItem → Order → status|Only permit valid transitions from pending to delivered.|Pending से delivery तक सही क्रम ही लें।
Project Management Application|Create tasks, assign ownership and track completion.|काम बनाएँ, मालिक दें और प्रगति देखें।|MERN|Board → Task(title, owner, status)|Add drag-and-drop columns and a keyboard alternative.|Columns में खींचकर रखने और keyboard का तरीका दें।
Full Stack Blogging Platform|Write posts, edit drafts and publish articles.|लेख लिखें, बदलें और प्रकाशित करें।|MERN|Author → POST /posts → GET /posts/:slug|Enforce unique slugs and keep draft posts private.|अलग slug रखें और draft निजी रखें।
SaaS Analytics Dashboard|Collect events and calculate aggregate usage.|Events को जोड़कर इस्तेमाल का सार निकालें।|MERN · Aggregation|Tenant → Event(type, value, time) → GET /metrics|Isolate tenant queries and group time-series data by day.|हर tenant का data अलग रखें और दिन के हिसाब से जोड़ें।`
    .split("\n")
    .map((line) => line.split("|"));
const snippets = [
  '<p>Web developer · Delhi</p><details><summary>Featured work</summary><p>Study timer · HTML, CSS and JavaScript</p></details><a href="mailto:hello@example.org">Contact</a>',
  "<h2>Plan your week</h2><details><summary>Compare plans</summary><p>Basic ₹0 · Pro ₹299</p></details>",
  '<input id="a" type="number" value="15"><select id="op"><option>+</option><option>-</option><option>×</option><option>÷</option></select><input id="b" type="number" value="3"><button onclick="calc()">=</button><script>function calc(){let x=+a.value,y=+b.value;output.textContent=[x+y,x-y,x*y,y?x/y:"Cannot divide by zero"][op.selectedIndex]}</script>',
  "",
  "<script>function clock(){output.textContent=new Date().toLocaleTimeString()}clock();setInterval(clock,1000)</script>",
  '<small>Sample readings</small><select onchange="output.textContent=this.value"><option>Choose city</option><option value="28°C, sunny">Delhi</option><option value="24°C, clouds">Pune</option></select>',
  "<p>Which element creates a link?</p><button onclick=\"output.textContent='Correct! 1/1'\">a</button><button onclick=\"output.textContent='Try again'\">p</button>",
  "",
  "",
  '<button id="make">Generate 16 characters</button><script>make.onclick=()=>output.textContent=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"[n%64]).join("")</script>',
];
export function sample(n: number) {
  const [name] = projects[n];
  const search = {
    10: ["Arrival", "Dune", "Moon"],
    11: ["Tomato soup", "Corn salad", "Onion and tomato pasta"],
    14: [
      "Node developer · Delhi",
      "React intern · Mumbai",
      "MySQL DBA · Delhi",
    ],
  }[n];
  const amount = [7, 12, 15, 19, 20, 26, 29].includes(n),
    task = [3, 23, 27].includes(n);
  let body =
    snippets[n] ||
    `<form id="form"><input required id="entry" placeholder="${amount ? "Amount" : n === 21 ? "Message" : n === 25 ? "Date and time" : "New entry"}" type="${amount ? "number" : n === 25 ? "datetime-local" : "text"}"><button>Add</button></form><section id="list"></section>
<script>
const entries=[]
function render(){
 list.replaceChildren()
 entries.forEach((text,index)=>{
  const row=document.createElement('p')
  row.textContent=text
  ${task ? "row.onclick=()=>row.classList.toggle('done');row.style.cursor='pointer'" : ""}
  const del=document.createElement('button')
  del.textContent='×'
  del.onclick=event=>{event.stopPropagation();entries.splice(index,1);render()}
  row.append(del);list.append(row)
 })
 output.textContent='Total: '+${amount ? "entries.reduce((a,b)=>a+Number(b),0)" : "entries.length"}
}
form.onsubmit=event=>{
 event.preventDefault()
 const text=entry.value.trim()
 if(!text)return
 ${n === 25 ? "if(entries.includes(text)){output.textContent='Slot taken';return}" : ""}
 entries.push(text);entry.value='';render()
}
</script>`;
  if (search)
    body =
      '<input id="term" placeholder="Search"><script>const rows=' +
      JSON.stringify(search) +
      ';function filter(){output.textContent=rows.filter(r=>r.toLowerCase().includes(term.value.toLowerCase())).join(" / ")||"No match"}term.oninput=filter;filter()</script>';
  if (n === 16)
    body =
      '<input type="url" id="address" placeholder="https://example.org"><button onclick="save()">Shorten</button><div id="links"></div><script>function save(){try{const u=new URL(address.value);if(!["http:","https:"].includes(u.protocol))throw Error();const a=document.createElement("a");a.href=u.href;a.textContent="/go/"+links.children.length;links.append(a)}catch{output.textContent="Invalid URL"}}</script>';
  if (n === 17)
    body =
      '<p>UI demo · no credentials</p><button id="toggle">Sign in as demo</button><script>let active=false;toggle.onclick=()=>{active=!active;output.textContent=active?"Welcome, learner":"Signed out";toggle.textContent=active?"Sign out":"Sign in as demo"}</script>';
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name}</title>
<style>body{font:16px system-ui;padding:16px;background:#0d1721;color:white}button,input,select,a{display:inline-block;padding:10px;margin:4px;border:none;border-radius:6px;max-width:75%}button,a{background:#4ae9be;color:#062321;cursor:pointer}output{display:block;color:#74f6d1;font-size:20px;margin:10px 0}.done{text-decoration:line-through}</style>
<h2>${name}</h2><output id="output"></output>
${body}`;
}
export async function download(n) {
  const Zip = (await import("jszip")).default,
    z = new Zip();
  if (n >= 10) {
    const files = n === 17 ? loginKit() : kit(n, projects[n][0]);
    for (const [path, source] of Object.entries(files))
      z.file("workshop/" + path, source as string);
  }
  z.file("index.html", sample(n));
  z.file(
    "README.md",
    projects[n].join("\n\n") +
      (n >= 10
        ? "\n\nSee workshop/README.md for the runnable local project including setup and verification."
        : "") +
      "\n\nOpen index.html in a browser. This isolated prototype uses sample data in memory.",
  );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(await z.generateAsync({ type: "blob" }));
  a.download = "StackPath-project-" + (n + 1) + ".zip";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
