import Mark from "./Mark";
import { useState } from "react";

const stages = [
  ["Plan", "Break the question into two checks. How many steps can a funnel have? How long can its conversion window be?"],
  ["Retrieve", "Find the funnel specification and the release notes. The specification defines step limits. The notes also cover conversion windows."],
  ["Verify", "The specification supports 2–12 steps. Only the release notes support the 1-minute to 90-day window."],
  ["Answer", "Report both limits. Compare each claim with the two passages in the saved answer above."]
];

export function EvidenceTrace(){
  const [stage,setStage]=useState(0);
  return <section className="lab">
    <h3>Follow the evidence</h3>
    <div role="group" aria-label="Example research stages">{stages.map(([label],i)=>
      <button key={label} aria-pressed={stage===i} onClick={()=>setStage(i)}>{label}</button>)}</div>
    <p role="status"><span key={stage}>{stages[stage][1]}</span></p>
  </section>;
}

export function SessionDemo(){
  const [active,setActive]=useState(0);
  const [commands,setCommands]=useState([0,0]);
  const names=["Atlas","Signal"];
  return <section className="lab">
    <h3>Try switching projects</h3>
    <p>This simulation keeps a separate terminal history for each project. Run a command, switch projects, then switch back.</p>
    <div role="group" aria-label="Simulated projects">{names.map((name,i)=>
      <button key={name} aria-pressed={active===i} onClick={()=>setActive(i)}>{name}</button>)}</div>
    <pre aria-live="polite">{names[active]} · Session {active+1}{"\n"}{commands[active] ? "$ pwd\nD:/Projects/"+names[active]+"\nCommands run: "+commands[active] : "$ _"}</pre>
    <button className="line" onClick={()=>setCommands(prev=>prev.map((n,i)=>i===active?n+1:n))}>Run pwd <Mark name="enter"/></button>
  </section>;
}
