import Mark from "../Mark";
import { useEffect, useRef, useState } from "react";
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");

const phases = [
  { title: "Match in progress", text: "Both players see the board and clocks held by the host.", host: "Hosting", guest: "Connected" },
  { title: "Guest disconnected", text: "The Wi-Fi connection drops. The host pauses both clocks.", host: "Paused", guest: "Offline" },
  { title: "Move rejected", text: "The host declines the move while one player is away.", host: "Paused", guest: "Offline" },
  { title: "Session restored", text: "The guest reconnects. The host sends the saved board and clock values.", host: "Syncing", guest: "Rejoining" },
  { title: "Match resumed", text: "Both clients agree on the position. No time was deducted during the interruption.", host: "Hosting", guest: "Connected" },
] as const;

export default function LanChessInteractive() {
  const [phase, setPhase] = useState(0);
  const [reduced, setReduced] = useState(motionPreference.matches);
  useEffect(() => {
    const sync = () => setReduced(motionPreference.matches);
    motionPreference.addEventListener("change", sync);
    return () => motionPreference.removeEventListener("change", sync);
  }, []);
  const timers = useRef<number[]>([]);
  function cancel() { timers.current.forEach(clearTimeout); timers.current = []; }
  useEffect(() => cancel, []);
  useEffect(() => { if (reduced) cancel(); }, [reduced]);
  function advance() {
    cancel();
    if (reduced) { setPhase(prev => prev === 4 ? 1 : prev + 1); return; }
    setPhase(1);
    timers.current = [2, 3, 4].map((next, i) => window.setTimeout(() => setPhase(next), (i + 1) * 1200));
  }
  const running = phase > 0 && phase < 4;
  const state = phases[phase];
  return <div className="replay-demo" data-phase={phase}>
    <div className="replay-top"><strong>Connection replay</strong><span>5 + 2 blitz</span></div>
    <div className="replay-players">
      <div className="replay-seat"><span>Host · White</span><strong>4:38</strong><small>{state.host}</small></div>
      <div className="wire" aria-hidden="true"><i/><b><Mark name={running?"pause":"sync"}/></b><i/></div>
      <div className="replay-seat"><span>Guest · Black</span><strong>4:42</strong><small>{state.guest}</small></div>
    </div>
    <div className="replay-steps" aria-hidden="true">{phases.map((item, i) => <span key={item.title} data-active={i <= phase}/>)}</div>
    <div role="status" className="replay-status"><h3>{state.title}</h3><p>{state.text}</p></div>
    <div className="replay-controls"><button type="button" className="action-solid" disabled={running && !reduced} onClick={advance}>{phase === 0 ? "Simulate a disconnect" : phase === 4 ? "Replay disconnect" : reduced ? "Next step" : "Replaying…"}<span aria-hidden="true"><Mark name="next"/></span></button>
      {phase > 0 && <button className="replay-reset" type="button" onClick={() => { cancel(); setPhase(0); }}>Reset</button>}
    </div>
  </div>;
}