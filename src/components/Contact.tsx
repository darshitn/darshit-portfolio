import { messageCopy as copy } from "../data/site";
import { ContactLinks } from "./Details";
import portrait from "../assets/darshit.jpg";

export default function Contact() {
  return (
    <section className="reach" id="contact" aria-labelledby="contact-heading">
      <div className="post" aria-hidden="true">
        <span className="letter"><img alt="" src={portrait} width="54" height="54" /></span>
        <span className="envelope" />
        <svg viewBox="0 0 160 84" fill="none">
          <path d="M2 62C26 69 59 52 47 35S14 65 61 64Q92 66 118 24" stroke="currentColor" strokeDasharray="4 5" strokeWidth="2" strokeLinecap="round"/>
          <g className="plane" transform-origin="130 20"><path d="m104 16 46-14-22 38-5-16z" fill="currentColor"/><path d="m123 24 22-18" stroke="white" strokeWidth="2"/></g>
        </svg>
      </div>
      <div className="reach-intro">
        <h2 id="contact-heading">{copy.heading}</h2>
        <p>{copy.blurb}</p>
        <ContactLinks />
      </div>
    </section>
  );
}
