import { useState } from "react";
import video from "../assets/projects/foundry.mp4";

export function FoundryFilm(){
  return <figure className="foundry-film">
    <video controls playsInline preload="metadata" src={video} aria-label="Foundry backpack recovery walkthrough"/>
    <figcaption>A student compares two matching reports and verifies a private detail before pickup.</figcaption>
  </figure>
}

export default function FoundryDemo(){
  const [choice,choose]=useState<number>();
  const results=[
    "Only bag A matches. The desk reserves it and issues one pickup code. The finder can redeem it once.",
    "Both bags match. The desk sends both claims to staff for review and withholds the pickup code.",
    "Neither bag matches. The owner can try again. After three failed attempts, staff review the claim."
  ];
  return <section className="lab claim-demo">
    <h3>Two bags. One claim.</h3>
    <p>Two black backpacks turn up at the library. The owner says a blue notebook is inside. Try changing which bags contain one.</p>
    <div role="group" aria-label="Which bags contain a blue notebook?">
      {["Only A","Both bags","Neither"].map((label,i)=><button key={label} aria-pressed={choice===i} onClick={()=>choose(i)}>{label}</button>)}
    </div>
    <p role="status">{choice===undefined?"Choose a scenario to see how the desk handles the claim.":results[choice]}</p>
  </section>
}
