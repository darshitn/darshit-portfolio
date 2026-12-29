import { useEffect, useRef, useState, type FormEvent } from "react";
import { messageCopy as copy, site } from "../data/site";
import { ContactLinks } from "./Details";
import { Icon } from "./ProfileArt";
import portrait from "../assets/darshit.jpg";
import { gmailCompose } from "../lib/email";

type Phase = "edit" | "pending" | "submitted" | "draft" | "error" | "limited";
const empty = { name: "", email: "", note: "" };
const keys = Object.keys(empty) as (keyof typeof empty)[];

export default function Contact() {
  const [direct, setDirect] = useState(false);
  const [fields, setFields] = useState(empty);
  const [phase, setPhase] = useState<Phase>("edit");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Partial<typeof empty>>({});
  const form = useRef<HTMLFormElement>(null);
  const requestId = useRef("");
  const pending = phase === "pending";
  const sent = phase === "submitted";
  const failed = phase === "error" || phase === "limited";
  const signature = [fields.name.trim(), fields.email.trim()].filter(Boolean).join("\n");
  const draft = [fields.note.trim(), signature].filter(Boolean).join("\n\n");
  const subject = fields.name.trim() ? copy.subject + fields.name.trim() : copy.defaultSubject;

  useEffect(() => {
    if (location.protocol === "file:") return;
    const controller = new AbortController();
    fetch("/api/contact", {signal: controller.signal})
      .then(response => response.ok && response.headers.get("content-type")?.includes("application/json")
        ? response.json() : null)
      .then(result => { if (result?.enabled === true) setDirect(true); })
      .catch(() => { /* Keep browser-based compose available. */ });
    return () => controller.abort();
  }, []);

  function edit(key: keyof typeof empty, value: string) {
    setFields(old => ({ ...old, [key]: value }));
    setErrors(old => ({...old, [key]: undefined}));
    setPhase("edit");
    setFeedback("");
    requestId.current = "";
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || sent) return;
    const destination = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const useGmail = destination === "gmail" || (!direct && destination !== "mailto");
    const invalid: Partial<typeof empty> = {};
    for (const key of keys) {
      if ((!useGmail && direct || key === "note") && !fields[key].trim()) invalid[key] = copy.required;
    }
    if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) invalid.email = copy.emailInvalid;
    setErrors(invalid);
    const first = keys.find(key => invalid[key]);
    if (first) {
      form.current?.querySelector<HTMLElement>('[name="' + first + '"]')?.focus();
      return;
    }
    setFeedback("");
    if (destination === "mailto") {
      setPhase("edit");
      location.href = "mailto:" + site.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(draft);
      return;
    }
    if (useGmail) {
      setPhase("draft");
      window.open(gmailCompose(subject, draft), "_blank", "noopener,noreferrer");
      return;
    }
    setPhase("pending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch("/api/contact", {
        method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({...fields, email: fields.email.trim(), id: requestId.current, website: form.current?.querySelector<HTMLInputElement>('[name="website"]')?.value}),
        signal: controller.signal,
      });
      if (response.status === 429) return setPhase("limited");
      if (!response.ok || !(await response.json()).accepted) throw new Error();
      setPhase("submitted");
      setFields(empty);
      requestId.current = "";
    } catch {
      setPhase("error");
    } finally { clearTimeout(timer); }
  }

  async function copyDraft() {
    try { await navigator.clipboard.writeText(draft); setFeedback(copy.copied); }
    catch { setFeedback(copy.manual); }
  }

  return (
    <section className="reach" id="contact" aria-labelledby="contact-heading" data-phase={phase}>
      <div className="reach-intro">
        <div className="post" aria-hidden="true">
          <span className="letter"><img alt="" src={portrait} width="54" height="54" /></span>
          <span className="envelope" />
          <svg viewBox="0 0 160 84" fill="none">
            <path d="M2 62C26 69 59 52 47 35S14 65 61 64Q92 66 118 24" stroke="currentColor" strokeDasharray="4 5" strokeWidth="2" strokeLinecap="round"/>
            <g className="plane" transform-origin="130 20"><path d="m104 16 46-14-22 38-5-16z" fill="currentColor"/><path d="m123 24 22-18" stroke="white" strokeWidth="2"/></g>
          </svg>
        </div>
        <h2 id="contact-heading">{copy.heading}</h2>
        <p>{copy.blurb}</p>
        <ContactLinks />
      </div>
      <form className="composer" ref={form} noValidate onSubmit={submit} aria-busy={pending}>
        <input type="text" className="trap" tabIndex={-1} aria-hidden="true" autoComplete="off" name="website"/>
        {keys.map(key => {
          const props = {
            id: "from-" + key, name: key, value: fields[key], required: direct || key === "note", disabled: pending || sent,
            "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? key + "-error" : undefined,
          };
          return <div className={"field field-" + key} key={key}>
            <label htmlFor={props.id}>{copy[key]}</label>
            {!props.required && <small>{copy.optional}</small>}
            {key === "note" ? <>
              <small aria-hidden="true">{fields.note.length} / 1000</small>
              <textarea {...props} rows={5} maxLength={1000} placeholder={copy.placeholder} onChange={e => edit(key,e.target.value)} />
            </> : <input {...props} type={key === "email" ? "email" : "text"} maxLength={key === "email" ? 254 : 80}
              autoComplete={key} onChange={e => edit(key,e.target.value)} />}
            {errors[key] && <p role="alert" className="error" id={key + "-error"}>{errors[key]}</p>}
          </div>;
        })}
        <div className="dispatch">
          {sent ? <button type="button" className="send" onClick={() => {
            setPhase("edit");
            requestAnimationFrame(() => form.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus());
          }}>{copy.another}<Icon name="check" /></button> :
          <button className="send" type="submit" disabled={pending}>
            {pending ? copy.sending : failed ? copy.retry : direct ? copy.send : copy.open}
            <Icon name={direct ? "send" : "external"} />
          </button>}
          {direct && !pending && !sent && <button type="submit" value="gmail">{copy.open}<Icon name="external" /></button>}
          {!direct && <button type="submit" value="mailto">{copy.otherApp}</button>}
          {!pending && !sent && fields.note.trim() && <button type="button" onClick={copyDraft}>{copy.copy}</button>}
        </div>
        <p className={failed ? "error" : "delivery"} role="status">
          {feedback || (sent ? copy.sent : phase === "draft" ? copy.ready : phase === "limited" ? copy.window
            : failed ? copy.failed : direct ? "" : copy.handoff)}
        </p>
      </form>
    </section>
  );
}
