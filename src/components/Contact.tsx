import { useEffect, useRef, useState } from "react";
import { messageCopy as copy } from "../data/site";
import { ContactLinks } from "./Details";
import portrait from "../assets/darshit.jpg";

const route = "M2 62C26 69 59 52 47 35S14 65 61 64Q96 65 127 18";

function Envelope() {
  const post = useRef<HTMLButtonElement>(null);
  const [enabled, setEnabled] = useState(false);

  function fly() {
    const element = post.current;
    if (!element || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const trail = element.querySelector("mask path")!;
    const plane = element.querySelector(".flight")!;
    if (plane.getAnimations().length) return;
    const path = element.querySelector<SVGPathElement>(".route")!;
    const length = path.getTotalLength();
    // Sample the actual SVG loop once, then let the browser play the transforms.
    let angle = 0;
    const frames = Array.from({length: 91}, (_, i) => {
      const distance = length * i / 90;
      const point = path.getPointAtLength(distance);
      const ahead = path.getPointAtLength(Math.min(length, distance + 1));
      const behind = path.getPointAtLength(Math.max(0, distance - 1));
      const tangent = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI + 40;
      if (i < 80) angle += ((tangent - angle + 900) % 360) - 180;
      else angle += (Math.round(angle / 360) * 360 - angle) / (91 - i);
      const scale = .34 + .66 * (i / 90);
      return { transform: `translate(${point.x}px, ${point.y}px) rotate(${angle}deg) scale(${scale})`, opacity: Math.min(1, i / 7) };
    });
    const timing = { duration: 980, easing: "ease-in-out" };
    plane.animate(frames, timing);
    trail.animate([{strokeDashoffset: "1"}, {strokeDashoffset: "0"}], timing);
    element.querySelector(".letter")!.animate([
      {translate: "0 0"}, {translate: "0 -15px", rotate: "7deg", offset: .42}, {translate: "0 0"}
    ], {duration: 650, easing: "ease-in-out"});
  }

  useEffect(() => {
    const button = post.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => {
      setEnabled(motion.matches);
      if (!motion.matches) button.getAnimations({subtree:true}).forEach(animation => animation.cancel());
    };
    update();
    motion.addEventListener("change", update);
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.intersectionRatio >= .65)) return;
      observer.disconnect();
      fly();
    }, {threshold: .65});
    observer.observe(button);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  return <button ref={post} type="button" className="post" aria-label={copy.replay}
    disabled={!enabled} aria-hidden={!enabled} onClick={fly}>
    <span className="letter"><img alt="" src={portrait} width="54" height="54" /></span>
    <span className="envelope" />
    <svg viewBox="0 0 160 84" fill="none" aria-hidden="true">
      <defs>
        <mask id="flight-path">
          <path d={route} stroke="white" strokeWidth="5" pathLength="1" strokeDasharray="1 1" />
        </mask>
      </defs>
      <path className="route" d={route} mask="url(#flight-path)" stroke="currentColor" strokeDasharray="4 5" strokeWidth="2" strokeLinecap="round"/>
      <g className="flight" transform="translate(127 18)">
        <g className="plane">
          <path d="m-23 -2 46-14-22 38-5-16z" fill="currentColor"/>
          <path d="m-4 6 22-18" stroke="white" strokeWidth="2"/>
        </g>
      </g>
    </svg>
  </button>;
}

export default function Contact() {
  return (
    <section className="reach" id="contact" aria-labelledby="contact-heading">
      <Envelope />
      <div className="reach-intro">
        <h2 id="contact-heading">{copy.heading}</h2>
        <p>{copy.blurb}</p>
        <ContactLinks />
      </div>
    </section>
  );
}
