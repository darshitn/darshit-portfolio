import {pathToFileURL} from "node:url";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9801;
const outputDir = path.resolve("output/minimal-check");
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
await sendSession('Page.navigate',{url:pathToFileURL(path.resolve('scripts/internship-resume.html')).href})
await wait(800)
const pdf=await sendSession('Page.printToPDF',{printBackground:true,preferCSSPageSize:true})
fs.writeFileSync("public/Darshit-N-Resume.pdf",Buffer.from(pdf.result.data,"base64"))
ws.close();browserProc.kill()
}
run().catch(e=>{console.log(e);process.exit(1)})
