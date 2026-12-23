import {pathToFileURL} from "node:url";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9816;
const outputDir = path.resolve("output/gallery-check");
const tempUserData = path.join(os.tmpdir(), "edge_baseline_" + Date.now());

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function run() {
  console.log("Launching Edge on port", PORT);
  const browserProc = spawn(EDGE_PATH, [
    "--headless=new",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${tempUserData}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-gpu"
  ]);

  let wsUrl = "";
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 200));
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        break;
      }
    } catch {}
  }

  if (!wsUrl) {
    console.error("Failed to connect to browser CDP");
    browserProc.kill();
    process.exit(1);
  }

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let idCounter = 1;
  const pending = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  };

  function send(method, params = {}) {
    return new Promise((resolve) => {
      const id = idCounter++;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  const targetRes = await send("Target.createTarget", { url: "about:blank" });
  const targetId = targetRes.result.targetId;
  const sessionRes = await send("Target.attachToTarget", { targetId, flatten: true });
  const sessionId = sessionRes.result.sessionId;

  function sendSession(method, params = {}) {
    return new Promise((resolve) => {
      const id = idCounter++;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, sessionId, method, params }));
    });
  }

  await sendSession("Page.enable");
  await sendSession("Runtime.enable");

const wait=ms=>new Promise(r=>setTimeout(r,ms))
const check=async expression=>console.log((await sendSession('Runtime.evaluate',{expression,returnByValue:true})).result.result.value)
for(const [width,height] of [[1280,800],[390,844],[320,640],[768,1024]]){
await sendSession('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600})
await sendSession('Page.navigate',{url:pathToFileURL(path.resolve('output/Darshit-N.html')).href})
await wait(1450)
await check('[document.title,innerWidth,document.body.scrollWidth,document.querySelector("h1")?.innerText,document.querySelector(".summary")?.innerText]')
async function snap(name){const s=await sendSession('Page.captureScreenshot',{format:'jpeg',quality:86});fs.writeFileSync(outputDir+'/'+name+'.jpg',Buffer.from(s.result.data,'base64'))}
const run=async expression=>{
  const r=await sendSession('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  const value=r.result.result.value;
  if(r.result.exceptionDetails || /failed|overflow/.test(JSON.stringify(value)??"")){
    process.exitCode=1;
    console.error(r.result.exceptionDetails?.exception.description??value);
  }
  console.log(value);
}
await snap("hero"+width);
await run(`document.querySelector(".retry").scrollIntoView({block:"center",behavior:"instant"})`);
await wait(300);await snap("retry"+width);
await run(`document.querySelector(".retry button").click()`);await wait(200);await snap("detail"+width);
await run(`(async()=>{const imgs=[...document.querySelectorAll('.enlarge img')];await Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()}));return [[...document.querySelectorAll('.project-row')].map(r=>r.id),document.querySelectorAll('.shelf article').length, document.body.scrollWidth]})()`)
for(const id of ['lan-chess','agent-workbench']){
await run(`document.querySelector('#${id} .project-view').scrollIntoView({behavior:'instant',block:'center'});document.querySelector('#${id}').id`)
await wait(240);await snap(id+width)
await run(`(async()=>{const panel=document.querySelector('#${id}'),wait=ms=>new Promise(r=>setTimeout(r,ms));let log=[]
for(const view of [...panel.querySelectorAll(".views button")].slice(0,2)){
view.click();await wait(100)
for(const b of panel.querySelectorAll(".enlarge")){
b.click();await wait(80)
const d=panel.querySelector("dialog[open]"),img=d.querySelector("img");await img.decode()
log.push([img.naturalWidth,img.clientWidth,img.clientHeight])
if(img.clientWidth>innerWidth||img.clientHeight>innerHeight)log.push('overflow')
const controls=d.querySelectorAll('button')
if(controls.length===3){controls[0].click();await wait(35);if(img.src===b.querySelector('img').src) log.push('switch failed')}
controls[controls.length-2].click();await wait(55)
if(d.querySelector('.image-body').scrollWidth<=d.querySelector('.image-body').clientWidth)log.push("zoom failed")
controls[controls.length-1].click()
}}
return log})()`)
}
await run(`(async()=>{
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const ids=[...document.querySelectorAll(".project-row")].map(row=>row.id);
  if(ids.join()!=="lan-chess,recoverai,agent-workbench" || document.body.scrollWidth>innerWidth) throw Error("Homepage layout");
  if(document.querySelectorAll(".retry .measure").length!==8) throw Error("Missing breakdown");
  if(document.querySelectorAll(".resume-code a").length!==3) throw Error("Missing repository");
  for(const id of ids){
    document.querySelector("#"+id+" .links button").click();
    await wait(500);
    const dialog=document.querySelector("dialog[open]");
    if(!dialog || dialog.scrollWidth>dialog.clientWidth+1 || location.hash!=="#"+id+"-case-study") throw Error("Case study "+id+" at "+innerWidth);
    if(innerWidth<=768 && dialog.querySelector("aside").getBoundingClientRect().top<dialog.querySelector(".decision").getBoundingClientRect().bottom) throw Error("Unstacked layout "+id);
    dialog.querySelector(".study-nav button").click();
    await wait(500);
    if(document.querySelector("dialog[open]")) throw Error("Dialog still open");
  }
  return "Case studies passed"
})()`);
await run(`document.querySelector(".theme").click()`);
await wait(700);
await run(`document.querySelector(".retry").scrollIntoView({block:"center",behavior:"instant"})`);
await snap("theme"+width);
await run(`document.querySelector(".theme").click()`);
await wait(500);
}
ws.close();browserProc.kill()
}
run().catch(e=>{console.log(e);process.exit(1)})
