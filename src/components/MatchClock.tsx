import {useState,useEffect,useId} from "react";

type Side = 0 | 1;
type Clock = {time: number[], side: Side | null, stamp: number, offline: boolean};
const fresh = ():Clock=>({time:[300000,300000],side:null,stamp:0,offline:false});
function settle(clock:Clock,stamp:number){
  if(clock.side===null||clock.offline) return {...clock,stamp};
  const time=clock.time.slice();
  time[clock.side]=Math.max(0,time[clock.side]-Math.max(0,stamp-clock.stamp));
  return {...clock,time,stamp};
}
const pad=(value:number)=>String(value).padStart(2,"0");
function display(ms:number){
  const s=Math.ceil(ms/1000);
  return pad(Math.floor(s/60))+":"+pad(s%60);
}
function Dial({time,side}:{time:number,side:Side}){
  const diff=(300000-time)/1000;
  return <svg className="face" viewBox="-100 -100 200 200" aria-hidden="true">
    {Array.from({length:60},(_,i)=><path key={i} d={i%5?"M0 -88v4":"M0 -89v10"} transform={"rotate("+i*6+")"} stroke="#2c2923" strokeWidth={i%5?1:2.8}/>)}
    {Array.from({length:12},(_,i)=><text key={i} x={66*Math.sin(i*Math.PI/6)} y={-66*Math.cos(i*Math.PI/6)+7} textAnchor="middle" fontSize="21" fontWeight="650" fill="#292824">{i||12}</text>)}
    <text y="-25" fontSize="7.5" textAnchor="middle" letterSpacing="1.1" fill="#625749">{side?"BLACK":"WHITE"}</text>
    <rect x="-23" y="23" width="46" height="17" rx="2" fill="#242220"/>
    <text y="35.5" fill="#f6eed8" fontSize="13" fontFamily="IBM Plex Mono,monospace" textAnchor="middle">{display(time)}</text>
    <path d="M-4 9L-3 -39L0 -50L3 -39L4 9Z" fill="#201e1a" transform={"rotate("+((side?58:-61)+diff/120)+")"}/>
    <path d="M-2 11L-2 -66L0 -77L2 -66L2 11Z" fill="#24211d" transform={"rotate("+((side?-53:53)+diff/10)+")"}/>
    <g transform={"rotate("+((side?128:224)+Math.floor(diff)*6)+")"} fill="#be3522"><path d="M-1 24V-81H1V24Z"/><circle cy="22" r="3.5"/></g>
    <circle r="6" fill="#222"/><circle r="3" fill="#d3b891"/>
  </svg>
}

export default function MatchClock(){
  const [clock,set]=useState(fresh);
  const id=useId();
  const ended=clock.time.includes(0);
  const running=!clock.offline&&!ended&&clock.side!==null;
  useEffect(()=>{
    if(!running)return;
    const timer=setInterval(()=>set(c=>settle(c,performance.now())),200);
    return ()=>clearInterval(timer);
  },[running]);
  function update(action:Side|"pause"|"link"){
    const now=performance.now();
    set(prev=>{
      const next=settle(prev,now);
      if(next.time.includes(0))return next;
      if(action==="link")next.offline=!next.offline;
      else if(!next.offline)next.side=action==="pause"?null:action;
      return next;
    });
  }
  const status=ended?(clock.time[0]?"White":"Black")+" ran out of time":clock.offline?"Disconnected. Both clocks frozen.":running?(clock.side?"Black":"White")+" to move":clock.time.every(t=>t===300000)?"Press either side to start":"Clocks paused";
  return <div className="experiment" data-enter-media="" role="group" aria-label="LAN Chess clock simulation">
    <svg className="hint" viewBox="0 0 170 72" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M42 8C37 22 29 42 43 30M30 20L51 16M48 21L44 33Q50 16 56 19M59 18Q55 40 71 17C70 25 65 53 56 49C48 44 71 34 77 28M87 18L84 29Q98 6 95 26Q108 6 104 24Q104 31 114 21C128 11 108 11 112 24Q114 31 129 18M136 4L131 17M130 23l-.4 1"/>
      <path d="M95 37Q73 61 32 59L46 51M32 59L44 67"/>
    </svg>
    <div className="instrument" data-offline={clock.offline}>
      <div className="case"><span className="maker">dn</span><i className="lamp"/></div>
      {([0,1] as const).map(i=><button key={i} type="button" className="paddle" aria-label={i?"Press Black’s clock":"Press White’s clock"} aria-describedby={id} disabled={ended||clock.offline} aria-pressed={clock.side===1-i} onClick={()=>update(i?0:1)}>
        <span className="plunger"/><span className="bezel"><Dial side={i} time={clock.time[i]}/></span>
      </button>)}
    </div>
    <div className="clock-status" id={id} role="status">{status}</div>
    <div className="clock-controls">
      <button className="line" onClick={()=>update("link")} disabled={ended}>{clock.offline?"Reconnect":"Drop Wi-Fi"}</button>
      <button className="line" onClick={()=>update("pause")} disabled={!running}>Pause</button>
      <button className="line" onClick={()=>set(fresh())} disabled={!ended&&!clock.offline&&clock.side===null&&clock.time.every(t=>t===300000)}>Reset</button>
    </div>
    <span className="readings" role="timer"><span>White {display(clock.time[0])}</span> <span>Black {display(clock.time[1])}</span></span>
  </div>
}
