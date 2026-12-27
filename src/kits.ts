// Source files included in the downloadable project workshops.
export const blueprints = {
  10: [
    "movies",
    "Title,Genre,Director",
    "Dune|Sci-Fi|Denis Villeneuve;Arrival|Sci-Fi|Denis Villeneuve;Moon|Drama|Duncan Jones",
  ],
  11: [
    "recipes",
    "Recipe,Ingredients,Instructions",
    "Tomato soup|tomato salt water|Blend and simmer;Lime soda|lime soda|Stir over ice",
  ],
  12: ["cart", "Product,Price,Quantity", "Notebook|120|1;Pen|15|3"],
  13: [
    "posts",
    "Title,Author,Body",
    "Getting started|Asha|My first day learning React",
  ],
  14: [
    "jobs",
    "Role,City,Skills",
    "Developer|Delhi|React Node;Designer|Mumbai|CSS",
  ],
  15: ["sales", "Team,Month,Revenue", "North|Jan|550;South|Jan|400"],
  16: ["links", "Alias,URL", "learn|https://developer.mozilla.org/"],
  18: ["enrollments", "Student,Course,Year", "Riya|HTML|2026"],
  19: ["stock", "SKU,Product,Quantity", "A1|Notebook|14;B4|Pencil|25"],
  20: [
    "orders",
    "Product,Price,Quantity",
    "Notebook|120|2;Pen|25|1",
    "Cart,Ordered,Delivered",
  ],
  21: ["messages", "Room,User,Message", "general|Asha|Welcome to the room!"],
  22: ["posts", "Author,Post", "Sam|Just shipped my first website"],
  23: [
    "lessons",
    "Course,Lesson",
    "React|Your first component;React|Props;React|State",
    "To study,Learning,Complete",
  ],
  24: [
    "openings",
    "Company,Role,Location",
    "Demo Co|React intern|Delhi",
    "Open,Applied,Interview,Closed",
  ],
  25: ["bookings", "Doctor,Slot,Alias", "Dr A|2027-04-12T09:30|Demo01"],
  26: [
    "orders",
    "Dish,Price,Quantity",
    "Pasta|250|1;Salad|180|1",
    "Pending,Preparing,Dispatched,Delivered",
  ],
  27: [
    "tasks",
    "Task,Owner",
    "Build homepage|Dee;Write tests|Asha",
    "Todo,In progress,Done",
  ],
  28: [
    "articles",
    "Title,Author,Body",
    "Why learn SQL|Sid|Start with a question about your data.",
    "Draft,Published",
  ],
  29: [
    "events",
    "Tenant,Event,Count",
    "Demo|Views|14;Demo|Saved|4;Team B|Views|19",
  ],
};
const client = `import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import config from './config.json'
const {title,fields,states,resource,seed}=config
const api='/api/'+resource
const initial=()=>JSON.parse(localStorage.getItem(resource)||'null')||seed
async function request(method,url,body){
 const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 const data=await r.json()
 if(!r.ok)throw Error(data.error||'Request failed')
 return data
}
function App(){
 const [rows,set]=useState(config.server?[]:initial),[query,search]=useState(''),[error,report]=useState(''),[editing,edit]=useState(null)
 const load=()=>request('GET',api).then(set).catch(e=>report(e.message))
 useEffect(()=>{
  if(config.server){
   load()
   const events=new EventSource('/changes')
   events.onmessage=load
   return ()=>events.close()
  }
 },[])
 const view=rows.filter(row=>fields.some(field=>String(row[field]).toLowerCase().includes(query.toLowerCase())))
 const amount=r=>Number(r.Price||1)*Number(r.Quantity||r.Count||r.Revenue||0)
 async function change(method,row){
  report('')
  try{
   if(config.server){
    await request(method,api+(method==='POST'?'':'/'+row.id),row)
    await load()
   }else{
    const updated=method==='POST'?[...rows,{...row,id:crypto.randomUUID()}]:method==='DELETE'?rows.filter(r=>r.id!==row.id):rows.map(r=>r.id===row.id?row:r)
    localStorage.setItem(resource,JSON.stringify(updated));set(updated)
   }
   return true
  }catch(e){report(e.message)}
 }
 async function submit(e){
  e.preventDefault()
  const form=e.currentTarget
  const item=Object.fromEntries(new FormData(form))
  if(fields.some(k=>!item[k].trim()))return report('Complete all fields')
  if(await change(editing?'PUT':'POST',{...editing,...item,status:editing?.status||states[0]||''})){
   edit(null);form.reset()
  }
 }
 return <main>
  <small>StackPath / {resource}</small><h1>{title}</h1>
  <form key={editing?.id||'new'} onSubmit={submit}>{fields.map(f=><label key={f}>{f}<input name={f} required maxLength={600} defaultValue={editing?.[f]||''} type={['Price','Quantity','Count','Revenue'].includes(f)?'number':f==='Slot'?'datetime-local':f==='URL'?'url':'text'} min="0" /></label>)}<button>{editing?'Save':'Add'}</button>{editing&&<button type="button" onClick={()=>edit(null)}>Cancel</button>}</form>
  <p role="alert">{error}</p><input placeholder="Filter records" value={query} onChange={e=>search(e.target.value)}/>
  <p>{view.length} records {fields.some(k=>['Quantity','Count','Revenue'].includes(k))?' · Total '+view.reduce((a,r)=>a+amount(r),0):''}</p>
  {states.length>0&&<p>{states.map(s=>s+' '+view.filter(r=>r.status===s).length).join(' / ')}</p>}
  {view.map(r=><article key={r.id}>
   <h2>{r[fields[0]]}</h2>
   {fields.slice(1).map(k=><p key={k}><b>{k}</b> {r[k]}</p>)}
   {r.Alias&&r.URL&&<a href={'/go/'+encodeURIComponent(r.Alias)}>Open short link</a>}
   {r.Price&&<strong>Subtotal {amount(r)}</strong>}
   {states.length>0&&<button disabled={r.status===states.at(-1)} onClick={()=>change('PUT',{...r,status:states[states.indexOf(r.status)+1]})}>{r.status} →</button>}
   <button onClick={()=>{edit(r);window.scrollTo(0,0)}}>Edit</button>
   <button onClick={()=>change('DELETE',r)}>Remove</button>
  </article>)}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)`;
const api = `import express from 'express'
import {readFile,writeFile,rename} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
const {resource,seed,fields,states}=JSON.parse(await readFile('config.json','utf8'))
const app=express()
app.use(express.json({limit:'16kb'}))
const clients=new Set()
app.get('/changes',(req,res)=>{
 res.set({'Content-Type':'text/event-stream','Cache-Control':'no-cache'})
 res.write(': connected\\n\\n')
 clients.add(res)
 res.on('close',()=>clients.delete(res))
})
let list,save
if(process.env.MONGO_URI){
 const {MongoClient}=await import('mongodb')
 const db=(await new MongoClient(process.env.MONGO_URI).connect()).db('stackpath_workshops')
 const c=db.collection('project_'+resource)
 list=async()=> (await c.findOne({_id:'demo'}))?.rows||seed
 save=rows=>c.replaceOne({_id:'demo'},{_id:'demo',rows},{upsert:true})
}else if(process.env.MYSQL_URL){
 const mysql=await import('mysql2/promise')
 const pool=mysql.createPool(process.env.MYSQL_URL)
 await pool.execute('CREATE TABLE IF NOT EXISTS workshops (project VARCHAR(50) PRIMARY KEY, document JSON NOT NULL)')
 list=async()=> (await pool.execute('SELECT document FROM workshops WHERE project=?',[resource]))[0][0]?.document||seed
 save=rows=>pool.execute('REPLACE INTO workshops(project,document) VALUES (?,?)',[resource,JSON.stringify(rows)])
}else{
 list=async()=>{try{return JSON.parse(await readFile('data.json','utf8'))}catch(e){if(e.code==='ENOENT')return seed;throw e}}
 save=async rows=>{await writeFile('data.tmp',JSON.stringify(rows));await rename('data.tmp','data.json')}
}
const route='/api/'+resource
app.get(route,async(req,res)=>res.json(await list()))
if(resource==='links')app.get('/go/:alias',async(req,res)=>{
 const row=(await list()).find(r=>r.Alias===req.params.alias)
 if(row)res.redirect(row.URL);else res.sendStatus(404)
})
let queue=Promise.resolve()
function write(req,res,next){
 queue=queue.then(async()=>{
  const rows=await list(),id=req.params.id||randomUUID()
  const at=rows.findIndex(row=>row.id===id)
  if(req.params.id&&at===-1)return res.status(404).json({error:'Missing record'})
  if(req.method==='DELETE')rows.splice(at,1)
  else{
   const row={id,status:states.includes(req.body.status)?req.body.status:states[0]||''}
   for(const key of fields){
    const v=req.body[key]
    if(typeof v!=='string'||!v.trim()||v.length>600)return res.status(400).json({error:'Check '+key})
    if(['Quantity','Price','Count','Revenue'].includes(key)&&!/^\\d{1,8}$/.test(v))return res.status(400).json({error:'Expected positive integer'})
    row[key]=v.trim()
   }
   if(row.URL&&(!/^https?:\\/\\//i.test(row.URL)||!URL.canParse(row.URL)))return res.status(400).json({error:'Use a web URL'})
   const unique={links:['Alias'],stock:['SKU'],bookings:['Doctor','Slot'],enrollments:['Student','Course']}[resource]
   if(unique&&rows.some(r=>r.id!==id&&unique.every(k=>r[k]===row[k])))return res.status(409).json({error:'Already taken'})
   if(at===-1)rows.push(row);else rows[at]=row
  }
  await save(rows)
  for(const client of clients)client.write('data: changed\\n\\n')
  res.json({ok:true})
 }).catch(next)
}
app.post(route,write)
app.put(route+'/:id',write)
app.delete(route+'/:id',write)
app.use(express.static('dist'))
app.listen(3000,'127.0.0.1',()=>console.log('Open http://127.0.0.1:3000'))`;
export function kit(n, title) {
  const bp = blueprints[n];
  if (!bp) return {};
  const [resource, columns, data, stages = ""] = bp,
    fields = columns.split(","),
    states = stages ? stages.split(",") : [],
    server = n >= 16;
  const seed = data
    .split(";")
    .map((row, i) =>
      Object.fromEntries([
        ["id", String(i)],
        ["status", states[0] || ""],
        ...row.split("|").map((v, j) => [fields[j], v]),
      ]),
    );
  return {
    "config.json": JSON.stringify(
      { resource, title, server, fields, states, seed },
      null,
      2,
    ),
    "index.html":
      '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      title +
      '</title><style>body{font:16px system-ui;background:#091321;color:#eee}main{max-width:800px;margin:auto;padding:24px}form,article{background:#142435;border-radius:14px;padding:16px;margin:14px 0;overflow-wrap:anywhere}label{display:block}input,button{padding:10px;border-radius:6px;margin:6px;border:0;max-width:90%}button{background:#51e4be;cursor:pointer}a,small{color:#51e4be}button:disabled{opacity:.6}</style><main id="root"></main><script type="module" src="/App.jsx"></script>',
    "App.jsx": client,
    "package.json": JSON.stringify(
      {
        private: true,
        type: "module",
        scripts: {
          start: server ? "vite build && node server.js" : "vite",
          build: "vite build",
        },
        dependencies: {
          react: "^19.2.0",
          "react-dom": "^19.2.0",
          vite: "^8.0.0",
          ...(server
            ? { express: "^5.1.0", mongodb: "^6.18.0", mysql2: "^3.14.0" }
            : {}),
        },
      },
      null,
      2,
    ),
    ...(server ? { "server.js": api } : {}),
    ".gitignore": "node_modules/\ndist/\ndata.json\n.env",
    "README.md":
      "# " +
      title +
      " workshop\n\nUse Node 24. Run npm install, then npm start.\n\n" +
      (server
        ? "Open http://127.0.0.1:3000. The Express API uses a local JSON file by default. Optionally set MONGO_URI or MYSQL_URL on the server before starting. Use an empty practice database. The database adapters store the demo as a single document. Only run one instance.\n\nGET and POST /api/" +
          resource +
          " and PUT or DELETE /api/" +
          resource +
          "/:id. Open two tabs and observe live changes via server-sent events.\n\n"
        : "Open the URL printed by Vite. Records persist in this browser. npm run build creates dist.\n\n") +
      "Practice with fictional data locally. The demo has no access control and is not a public service. Try creating, filtering, editing and removing a record. Refresh to check persistence. See the parent README for extensions.\n",
  };
}
export function loginKit() {
  return {
    "package.json": JSON.stringify(
      {
        private: true,
        type: "module",
        scripts: { start: "node server.js" },
        dependencies: { express: "^5.1.0", "express-session": "^1.18.2" },
      },
      null,
      2,
    ),
    "README.md":
      "Use Node 24. Run npm install then npm start. Open http://127.0.0.1:3000 and enter the one-time demo password printed in the terminal. Try an invalid password and inspect the browser cookie after success. Sign out and reload.\n\nThis localhost lesson uses a new demo password on each restart and session memory only. Never use real credentials. For production use an identity provider, durable session storage, HTTPS, abuse protection and secure cookies. Do not deploy this exercise publicly.",
    "server.js": `import express from 'express'
import session from 'express-session'
import {randomBytes} from 'node:crypto'
const app=express()
const pass=randomBytes(12).toString('hex')
app.use(express.urlencoded({extended:false,limit:'1kb'}))
app.use(session({secret:randomBytes(32).toString('hex'),resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'strict',maxAge:600000}}))
app.use((req,res,next)=>{
 res.set('Cache-Control','no-store')
 if(req.method!=='GET' && req.headers.origin!=='http://127.0.0.1:3000')return res.sendStatus(403)
 next()
})
app.get('/',(req,res)=>{
 res.send('<title>Session workshop</title><style>body{font:20px system-ui;margin:10%}input,button{padding:12px}</style><h1>Session workshop</h1>'+
 (req.session.user?'<p>Signed in as Demo</p><form method="post" action="/logout"><button>Sign out</button></form>':'<form method="post" action="/session"><input type="password" name="password" placeholder="Terminal password"><button>Sign in</button></form>'))
})
app.post('/session',(req,res,next)=>{
 if(req.body?.password!==pass)return res.status(401).send('Invalid password. <a href="/">Retry</a>')
 req.session.regenerate(err=>{if(err)return next(err);req.session.user='Demo';res.redirect(303,'/')})
})
app.post('/logout',(req,res,next)=>req.session.destroy(err=>err?next(err):res.redirect(303,'/')))
app.listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000 demo password',pass))`,
  };
}
