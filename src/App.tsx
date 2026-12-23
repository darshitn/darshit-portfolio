import FoundryDemo, { FoundryFilm } from "./components/FoundryDemo";
import Ripple from "./components/Ripple";
import Mark from "./components/Mark";
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react";
import { flushSync } from "react-dom";
import { projects, type Project } from "./data/projects";
import { stories } from "./data/collection";
import { site } from "./data/site";
import RetryComparison from "./components/RetryComparison";
import MatchClock from "./components/MatchClock";
import { SessionDemo } from "./components/StudyLab";
import KnightPuzzle from "./components/KnightPuzzle";
import LanChessInteractive from "./components/previews/LanChessInteractive";
import workbenchScreenshot from "./assets/workbench-1440.jpg";
import compactWorkbench from "./assets/workbench-720.jpg";

function ResumeLink(){
  return <a className="line resume" download="N_Darshit_Internship_Resume.pdf" href="/Darshit-N-Resume.pdf" aria-label="Download résumé as PDF">Résumé<span aria-hidden="true"> <Mark name="down"/></span></a>;
}

function WorkbenchPreview() {
  const [area,setArea]=useState(0);
  return <figure className="demo-workbench">
    <div className="crop" data-area={area}>
    <img src={workbenchScreenshot} srcSet={compactWorkbench + " 720w, " + workbenchScreenshot + " 1440w"}
      sizes="(max-width: 900px) 90vw, (max-width: 1050px) and (orientation: portrait) 90vw, (max-width: 1050px) 45vw, 53vw" width="1440" height="962"
      alt="Agent Workbench desktop preview showing projects, coding profiles and the terminal workspace" loading="lazy" /></div>
    <div className="zoom" role="group" aria-label="Screenshot view">{["Full view","Projects","Terminal"].map((label,i)=><button key={label} aria-pressed={area===i} onClick={()=>setArea(i)}>{label}</button>)}</div>
  </figure>;
}


const demos:Record<string,ComponentType> = {
  recovery: RetryComparison, foundry: FoundryDemo, chess: KnightPuzzle, workbench: WorkbenchPreview
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function BengaluruTime() {
  const [time, setTime] = useState(() => localTime.format(new Date()));
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format(new Date())), 10000);
    return () => window.clearInterval(timer);
  }, []);
  return <span>IST <time dateTime={time}>{time}</time></span>;
}

function Study({project, close}:{project:Project; close:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied,setCopied] = useState(false);
  const shareURL=location.protocol==="file:"?location.href:new URL("/projects/"+project.id+"/",location.href).href;
  const Demo = project.visual === "chess" ? LanChessInteractive : demos[project.visual];
  useLayoutEffect(()=>{
    const node = dialog.current!;
    node.showModal();
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return ()=>{node.close(); document.body.style.overflow=prior};
  },[]);
  return <dialog ref={dialog} aria-labelledby="study-name" onCancel={event=>{event.preventDefault();close()}}>
    <div className="wrap">
      <div className="study-nav"><button onClick={close}><Mark name="back"/> Back to portfolio</button>
        <button onClick={async()=>{try{await navigator.clipboard.writeText(shareURL);setCopied(true)}catch{window.prompt("Copy this link",shareURL)}}}>{copied?"Link copied":"Copy study link"}</button>
      </div>
      <h2 id="study-name">{project.name}</h2>
      <div className="study-body" data-study={project.visual}>
        <div><p className="decision">{project.decision}</p>
          {[[ "The problem",project.problem ],["Implementation",project.built],["Design",project.how],[project.visual==="recovery"?"Results and limits":"Testing",project.challenge]].map(([label,detail])=><section key={label}><h3>{label}</h3><p>{detail}</p></section>)}
          <a href={project.reference.url} className="line">{project.reference.label} <Mark name="out"/></a>
        </div>
        <aside>{project.visual==="chess" && <MatchClock/>}<div className="demo"><Demo/></div>
          {project.visual==="workbench" && <SessionDemo/>}
          <p className="tech">{project.tech.join(" · ")}</p>
          {project.repoUrl && <a className="line" href={project.repoUrl}>Source code <Mark name="out"/></a>}
        </aside>
      </div>
    </div>
  </dialog>;
}

function ProjectLinks({project,show}:{project:Project;show:(p:Project)=>void}){
  return <div className="links"><button className="action-solid" onClick={()=>show(project)}>Case study <span aria-hidden="true"><Mark name="out"/></span></button>
    {project.repoUrl&&<a className="line" href={project.repoUrl} aria-label={project.name+" source code"}>Code <Mark name="out"/></a>}</div>;
}

function Screenshot({src,caption,mobile}:{src:string;caption:string;mobile?:string}) {
  const modal = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(src);
  const [zoom,setZoom]=useState(false);
  function open(image:string){
    setActive(image);
    setZoom(false);
    modal.current?.showModal();
    viewport.current?.scrollTo(0,0);
  }
  return <figure className="capture">
    <div className={mobile?"screens paired":"screens"}>
      <button className="enlarge" aria-label={"Enlarge desktop screenshot. "+caption} onClick={()=>open(src)}>
        <img loading="lazy" src={src} alt={caption}/>
      </button>
      {mobile && <button className="enlarge handset" aria-label={"Enlarge mobile screenshot. "+caption} onClick={()=>open(mobile)}>
        <img loading="lazy" src={mobile} alt="Mobile view"/>
      </button>}
    </div>
    <figcaption>{caption}<button onClick={()=>open(src)} aria-label="View full size"><Mark name="out"/></button></figcaption>
    <dialog className="lightbox" ref={modal} aria-label={caption}>
      <div className="image-controls">
        {mobile && <button onClick={()=>open(active===src?mobile:src)}>{active===src?"Mobile":"Desktop"}</button>}
        <button onClick={()=>{setZoom(!zoom);viewport.current?.scrollTo(0,0)}}>{zoom?"Fit screen":"Zoom in"}</button>
        <button onClick={()=>modal.current?.close()}>Close ×</button>
      </div>
      <div ref={viewport} className={zoom?"image-body zoomed":"image-body"} onClick={e=>{if(e.target===viewport.current)modal.current?.close()}}>
        <img src={active} alt={caption} loading="lazy"/>
      </div>
    </dialog>
  </figure>
}

function Showcase({project}:{project:Project}){
  const [selected,select]=useState(0);
  const {pictures,action}=stories[project.visual];
  const Demo=demos[project.visual];
  if(project.visual==="recovery") return <div className="showcase"><RetryComparison/></div>;
  const options=pictures.map(pic=>pic[1]);
  const labels=[...options,action];
  if(project.visual==="foundry")labels.push("Watch demo");
  if(project.visual==="chess")labels.push("Disconnect test");
  return <div className="showcase">
    <div className="views" role="group" aria-label={project.name+" previews"}>
      {labels.map((label,i)=><button key={label} aria-pressed={selected===i} onClick={()=>select(i)}>{label}</button>)}
    </div>
    <div key={selected} className="demo project-view" data-view={selected}>
      {selected<options.length ? <Screenshot src={pictures[selected][0]} caption={pictures[selected][2]} mobile={pictures[selected][3]}/> :
        selected>options.length ? (project.visual==="foundry" ? <FoundryFilm/> : <LanChessInteractive/>) : project.visual==="workbench" ? <SessionDemo/> : <Demo/>}
    </div>
  </div>
}

function Gallery({show}:{show:(project:Project)=>void}) {
  // Keep the Foundry case study available through its existing permalink.
  return <>{projects.filter(p=>p.id!=="foundry").map(p=>{
    const story=stories[p.visual];
    return <section className="wrap project-row" key={p.id} id={p.id} tabIndex={-1}>
      <div className="story">
        <small>{p.index} / {story.category}</small>
        <h2>{p.name}</h2>
        <p>{story.intro} {story.insight}</p>
        <p className="tools">{p.tech.slice(0,4).join(" · ")}</p>
        <ProjectLinks project={p} show={show}/>
      </div>
      <Showcase project={p}/>
    </section>
  })}</>;
}

export default function App(){
  const [dark,setDark] = useState(document.documentElement.dataset.theme==="dark");
  const [study,setStudy] = useState<Project>();
  const trigger = useRef<HTMLElement|null>(null);
  const from = useRef("");
  function transition(next?:Project) {
    if (!document.startViewTransition || reduced.matches) return setStudy(next);
    const source = document.getElementById((next ?? study)!.id)?.querySelector<HTMLElement>(".demo");
    if(source && next) source.style.viewTransitionName="project";
    const change = document.startViewTransition(()=>{
      flushSync(()=>setStudy(next));
      if(source) source.style.viewTransitionName=next?"":"project";
    });
    change.finished.finally(()=>{if(source) source.style.viewTransitionName=""});
  }
  function show(p:Project){
    trigger.current=document.activeElement as HTMLElement;
    from.current=location.hash;
    history.pushState(null,"","#"+p.id+"-case-study");
    transition(p);
  }
  function close(){
    history.replaceState(null,"",from.current||location.href.split("#")[0]);
    transition();
    requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}));
  }
  useEffect(()=>{
    document.documentElement.dataset.theme=dark?"dark":"light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#101218":"#fafbff");
    try{localStorage.setItem("portfolio-theme",dark?"dark":"light")}catch{}
  },[dark]);
  useEffect(()=>{
    const motion = document.documentElement.dataset.motionModule;
    if(motion) void import(/* @vite-ignore */ motion).then(module=>module.init());
    function route(){
      const id=location.hash.slice(1);
      setStudy(projects.find(p=>id===p.id+"-case-study"));
    }
    route();
    window.addEventListener("hashchange",route);
    return ()=>window.removeEventListener("hashchange",route);
  },[]);
  return <div id="top">
    <a href="#main" className="skip">Skip to content</a>
    <header className="mast">
      <a className="monogram" aria-label="Darshit N, home" href="#top">DN<span>.</span></a>
      <nav aria-label="Main"><a className="line" href="#work">Projects</a><a className="line" href={site.github.url}>GitHub</a><a className="line" href="#contact">Contact</a></nav>
      <div className="locale"><BengaluruTime/>
      <button className="theme" aria-label={dark?"Switch to light theme":"Switch to dark theme"} onClick={event=>{
        if(reduced.matches || !document.startViewTransition) return setDark(!dark);
        const box=event.currentTarget.getBoundingClientRect();
        const root=document.documentElement;
        root.style.setProperty("--origin",(box.left+box.width/2)+"px "+(box.top+box.height/2)+"px");
        root.classList.add("switching");
        document.startViewTransition(()=>flushSync(()=>setDark(!dark))).finished.finally(()=>root.classList.remove("switching"));
      }}><span/></button></div>
    </header>
    <main id="main">
      <section className="landing">
        <Ripple dark={dark}/>
        <div className="identity">
          <p className="status">{site.status}</p>
          <h1>Darshit N<span>.</span></h1>
          <p className="focus">I build real-time apps and developer tools.</p>
          <p className="summary">B.Tech CSE · {site.institution} · {site.graduation}</p>
          <p className="honors">First-year CGPA 9.78/10 <span>·</span> 1st place, NIAT CODEVERSE</p>
          <div className="choices"><a className="action-solid" href="#work">View projects <Mark name="down"/></a><ResumeLink/></div>
        </div>
      </section>
      <div className="wrap work-heading" id="work">
        <h2>Selected projects<span>.</span></h2>
        <a className="line" href={site.github.url+"?tab=repositories"}>More on GitHub <Mark name="out"/></a>
      </div>
      <Gallery show={show}/>
      <details className="wrap resume-code">
        <summary>Source code for the projects on my résumé</summary>
        <nav aria-label="Résumé project repositories">
          {projects.filter(p=>p.id==="lan-chess" || p.id==="recoverai").map(p=><a key={p.id} href={p.repoUrl}>{p.name} <Mark name="out"/></a>)}
          <a href="https://github.com/darshitn/VegaDesk">VEGA AgentOS <Mark name="out"/></a>
        </nav>
      </details>
    </main>
    <footer id="contact" className="contact-bar">
      <div className="wrap">
        <a href={"mailto:"+site.email}>{site.email} <Mark name="out"/></a>
        <nav aria-label="Professional links">
          <ResumeLink/>
          <a href={site.linkedin.url}>LinkedIn <Mark name="out"/></a>
          <a href="#top">Back to top <Mark name="up"/></a>
        </nav>
      </div>
    </footer>
    {study && <Study key={study.id} project={study} close={close}/>}
  </div>;
}

