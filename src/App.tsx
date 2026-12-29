import { useEffect, useState } from "react";
import painted from "./assets/darshit-painted.jpg";
import portrait from "./assets/darshit.jpg";
import githubMark from "./assets/tech/github.svg";
import { highlights, profile, site } from "./data/site";
import type { TechId } from "./data/stack";
import { recoverPreview, selectedWork, type SelectedProject } from "./data/projects";
import { Icon } from "./components/ProfileArt";
import { Details, type Overlay } from "./components/Details";
import { TechStack, TechMark } from "./components/TechStack";
import Contact from "./components/Contact";
const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.zone, hour: "numeric", minute: "2-digit", hour12: true,
});

function Location() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  const parts = localTime.formatToParts(time);
  const hours = Number(parts.find(part => part.type === "hour")?.value);
  const minutes = Number(parts.find(part => part.type === "minute")?.value);
  return <div className="location">
    <svg width="17" height="17" viewBox="-10 -10 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle r="9" />
      <path d="M0 0V-4" transform={"rotate(" + (hours * 30 + minutes / 2) + ")"}/>
      <path d="M0 0V-6" transform={"rotate(" + minutes*6 + ")"}/>
    </svg>
    {profile.city}
    <time dateTime={time.toISOString()}>{localTime.format(time)}</time>
  </div>;
}

function ThemeSwitch() {
  const [theme, setTheme] = useState<"light" | "dark">(
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(document.body).backgroundColor);
    setTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Session only. */ }
  }
  return <button className="icon-button" onClick={toggle} aria-label={profile.theme[theme]} title={profile.theme[theme]}>
    <Icon key={theme} name={theme === "light" ? "moon" : "sun"} />
  </button>;
}

const sections = [
  ["work", profile.projects],
  ["campus", profile.campus],
  ["stack", profile.stack],
  ["contact", profile.contactShort],
] as const;

function MobileNavigation() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    const track = () => {
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index = targets.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .32).length - 1;
      setActive(end ? "contact" : targets[index]?.id ?? "");
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  return <nav className="mobile-nav" aria-label={profile.navigation}>
    {sections.map(([id, name]) => <a key={id} href={"#" + id}
      aria-current={active === id ? "location" : undefined}>{name}</a>)}
  </nav>;
}

function Campus() {
  return <section className="campus" id="campus" aria-labelledby="campus-title">
    <h2 id="campus-title">{profile.highlights}</h2>
    <ul>{highlights.map(item =>
      <li key={item.title}>
        <div className="campus-result">{item.result} <span>{item.unit}</span></div>
        <div>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
        </div>
      </li>
    )}</ul>
  </section>;
}

function ProjectIndex() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const sections = selectedWork.map(({id}) => document.getElementById(id + "-case-study")!);
    function update() {
      const line = window.innerHeight * 0.35;
      const index = sections.filter(section => section.getBoundingClientRect().top <= line).length;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setCurrent(atEnd ? sections.length - 1 : Math.max(0, index - 1));
    }
    update();
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <nav className="project-index" aria-labelledby="projects-heading">
    <h2 id="projects-heading">{profile.work}</h2>
    <ol>
      {selectedWork.map((item, i) => <li key={item.id}>
        <a href={"#" + item.id + "-case-study"} aria-current={current === i ? "location" : undefined}>
          <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          {item.name}
          <Icon name="arrow" />
        </a>
      </li>)}
    </ol>
  </nav>;
}

function Project({ item, open, select }: {
  item: SelectedProject;
  open: (overlay: Overlay) => void;
  select: (id: TechId) => void;
}) {
  return <article id={item.id + "-case-study"} tabIndex={-1} aria-labelledby={item.id}>
    <div className={"showcase" + (item.phone ? " paired" : "")}>
      <button className={"shot " + item.id} aria-haspopup="dialog"
        aria-label={[profile.expand, item.name, profile.desktop].join(" · ")} onClick={() => open({ project: item, mobile: false })}>
        <img src={item.preview[0]} srcSet={item.preview[0] + " 640w, " + item.preview[1] + " 1152w"}
          sizes="(max-width: 736px) min(81vw, 515px), min(53vw, 590px)"
          alt={item.alt} width={item.dimensions[0]} height={item.dimensions[1]}
          onError={event => recoverPreview(event.currentTarget, item.image)}
          loading="lazy" decoding="async" />
        <span className="expand"><Icon name="expand" /></span>
      </button>
      {item.phone && <button className="phone-shot" aria-haspopup="dialog"
        aria-label={[profile.expand, item.name, profile.mobile].join(" · ")} onClick={() => open({ project: item, mobile: true })}>
        <img src={item.phone.image} alt={item.phone.alt} width={item.phone.width} height={item.phone.height}
          onError={event => recoverPreview(event.currentTarget, item.phone!.image)} loading="lazy" decoding="async" />
      </button>}
    </div>
    <div className="project-heading">
      <h3 id={item.id}>{item.name}</h3>
      <div className="project-tools">{item.tools.map(tool =>
        <a key={tool} href="#stack" onClick={() => select(tool)}><TechMark id={tool} /></a>
      )}</div>
    </div>
    <p>{item.summary}</p>
    <dl className="project-notes">
      <div><dt>{profile.role}</dt><dd>{item.role}</dd></div>
      <div><dt>{profile.lesson}</dt><dd>{item.lesson}</dd></div>
    </dl>
    <div className="project-actions">
      {item.id === "lan-chess" && <button onClick={() => open("clock")} aria-haspopup="dialog">
        <Icon name="clock" />{profile.tryClock}
      </button>}
      {item.id === "foundry" && <a href={item.url} target="_blank" rel="noopener">
        <Icon name="play" />{item.evidence}<Icon name="external" /></a>}
      <a href={item.repo} target="_blank" rel="noopener" aria-label={item.name + " · " + profile.code}>
        <img className="mark mark-github" src={githubMark} alt="" width="18" height="18" />{profile.code}<Icon name="external" /></a>
      {item.id !== "foundry" && <a href={item.url} target="_blank" rel="noopener">
        <Icon name="test" />{item.evidence}<Icon name="external" /></a>}
    </div>
  </article>;
}

export default function App() {
  const [turns, setTurns] = useState(0);
  const showPainting = turns % 2 === 1;
  const flipLabel = showPainting ? "Flip back to the cat" : "Flip to see Darshit's illustrated portrait";
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [tech, setTech] = useState<TechId>("reading");

  useEffect(() => {
    // Preserve shared links from the original project pages on a cold load.
    const target = document.getElementById(location.hash.slice(1));
    if (location.hash === "#about") setOverlay("about");
    else target?.scrollIntoView({behavior: "instant"});
  }, []);

  function close() {
    setOverlay(null);
    if (location.hash === "#about") history.replaceState(null, "", location.href.split("#")[0]);
  }

  return <div className="page" id="top">
    <a className="skip-link" href="#work">{profile.skip}</a>
    <header className="masthead">
      <div className="identity"><img src="/favicon.svg" width="32" height="32" alt="" />{site.name}</div>
      <Location />
      <div className="actions">
        {sections.map(([id,name]) => <a key={id} href={"#" + id}>{name}</a>)}
        <ThemeSwitch />
      </div>
    </header>
    <MobileNavigation />
    <main>
      <section className="intro" aria-labelledby="hello">
        <button type="button" className="portrait" aria-label={flipLabel} title={flipLabel}
          onClick={() => setTurns(n => n + 1)} onPointerMove={event => {
          if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
          const card = event.currentTarget;
          const bounds = card.getBoundingClientRect();
          card.style.setProperty("--tilt-x", (0.5 - (event.clientY - bounds.top) / bounds.height) * 8 + "deg");
          card.style.setProperty("--tilt-y", ((event.clientX - bounds.left) / bounds.width - 0.5) * 8 + "deg");
        }}>
          <span className="portrait-turn" style={{ transform: "rotateY(" + turns * 180 + "deg)" }}>
            <span className="portrait-face" aria-hidden={showPainting}>
              <img src={portrait} width="460" height="460" alt={profile.avatar} fetchPriority="high" />
            </span>
            <span className="portrait-face portrait-back" aria-hidden={!showPainting}>
              <img src={painted} width="512" height="512" alt="Illustration of Darshit in glasses and a blue hoodie" />
            </span>
          </span>
          <span className="flip-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10a9 9 0 0 0-15-4L3 9m0-6v6h6M3 14a9 9 0 0 0 15 4l3-3m0 6v-6h-6" />
            </svg>
          </span>
          <svg aria-hidden="true" viewBox="0 0 48 46" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path d="M5 29q6 0 13 5M13 9q8 5 14 14M36 3l1 13"/>
          </svg>
        </button>
        <div className="bio">
          <div className="greeting">
            <h1 id="hello">{profile.greeting} <span>{profile.firstName}
              <svg aria-hidden="true" viewBox="0 0 240 16" fill="currentColor">
                <path d="M3 12Q103-4 218 5Q235 6 237 10Q234 12 220 10Q135 4 12 16Q-3 17 3 12"/>
              </svg>
            </span></h1>
          </div>
          <p className="student">{profile.student}</p>
          <p>{profile.introduction}</p>
          <div className="links">
            <button onClick={() => setOverlay("about")} aria-haspopup="dialog">{profile.more}<Icon name="arrow" /></button>
            <a href="/Darshit-N-Resume.pdf" target="_blank" rel="noopener">{profile.viewResume}<Icon name="external" /></a>
          </div>
          <div className="socials">
            <a href={site.github.url} target="_blank" rel="noopener"><TechMark id="github" /></a>
            <a href={site.linkedin.url} target="_blank" rel="noopener"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9.5h3ZM6.5 8a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5c0-2.7-3-2.6-3 0v5h-3V9.5h3v1.3c1.6-2.6 6-2.2 6 2.5Z"/></svg>{site.linkedin.label}</a>
            <a href="#contact"><Icon name="mail" />{profile.emailLink}</a>
          </div>
        </div>
        <a className="explore-work" href="#work"><Icon name="arrow" />{profile.exploreWork}</a>
      </section>
      <div className="overview" id="work" tabIndex={-1}>
        <div className="sidebar">
          <ProjectIndex />
          <section className="study">
            <h2>{profile.learningTitle}</h2>
            <p>{profile.learning}</p>
            <h3>{profile.education}</h3>
            <p>{site.institution}<br />{profile.degree}<br />{site.graduation}</p>
          </section>
        </div>
        <section className="gallery" aria-labelledby="projects-heading">
          {selectedWork.map(item => <Project item={item} open={setOverlay} select={setTech} key={item.id} />)}
        </section>
      </div>
      <Campus />
      <TechStack selected={tech} select={setTech} />
      <Contact />
    </main>
    <footer>
      <div className="identity"><img src="/favicon.svg" width="28" height="28" alt="" />{site.name}</div>
      <a href={site.github.url} target="_blank" rel="noopener">{site.github.label}<Icon name="external"/></a>
      <a href="#top">{profile.top}<Icon name="arrow" /></a>
    </footer>
    {overlay && <Details overlay={overlay} dismiss={close} />}
  </div>;
}
