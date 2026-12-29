import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile, site } from "../data/site";
import { recoverPreview, type SelectedProject } from "../data/projects";
import { Icon } from "./ProfileArt";
import MatchClock from "./MatchClock";

export function ContactLinks() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (status !== profile.copied) return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus(profile.copied);
    } catch {
      setStatus(profile.manualCopy);
    }
  }
  return <div className="contact">
    <div className="email">
      <a href={"mailto:" + site.email}><Icon name="mail" />{site.email}</a>
      <button className="icon-button" data-copied={status === profile.copied} onClick={copy} title={profile.copy} aria-label={profile.copy}>
        <Icon key={status} name={status === profile.copied ? "check" : "copy"} />
      </button>
    </div>
    <a href={site.linkedin.url} target="_blank" rel="noopener">{site.linkedin.label}<Icon name="external" /></a>
    <p className="feedback" role="status">{status}</p>
  </div>;
}

export type Overlay = {project: SelectedProject; mobile: boolean} | "about" | "clock";

export function Details({ overlay, dismiss }: { overlay: Overlay; dismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [mobile, setMobile] = useState(typeof overlay === "object" && overlay.mobile);
  async function close(detail: number) {
    const dialog = ref.current!;
    if (!detail || !dialog.getAnimations) return dismiss();
    if (dialog.hasAttribute("data-closing")) return;
    dialog.setAttribute("data-closing", "");
    // Wait only for the panel itself. Clock and child animations may keep running.
    await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished));
    if (dialog.open) dismiss();
  }
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const title = overlay === "about" ? profile.about : overlay === "clock" ? profile.experiment : overlay.project.name;
  const project = typeof overlay === "object" ? overlay.project : null;
  const preview = mobile && project?.phone ? project.phone : project;
  return <dialog ref={ref} aria-labelledby="detail-title" className={typeof overlay === "object" ? "lightbox" : ""}
    onCancel={event => { event.preventDefault(); dismiss(); }}
    onClick={event => { if (event.target === event.currentTarget) void close(event.detail); }}>
    <section>
      <header>
        <h2 id="detail-title">{title}</h2>
        {overlay === "about" && <svg className="about-stroke" aria-hidden="true" viewBox="0 0 96 12" fill="none">
          <path d="M2 9Q44 -1 94 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>}
        <button className="icon-button" aria-label={profile.close} onClick={event => void close(event.detail)}><Icon name="close" /></button>
      </header>
      {overlay === "about" ? <>
        {profile.story.map(text => <p key={text}>{text}</p>)}
        <h3>{profile.approach}</h3>
        <p>{profile.assistance}</p>
        <ContactLinks />
      </> : overlay === "clock" ? <>
        <p>{profile.clockHint}</p>
        <MatchClock />
      </> : <>
        {preview && <div className="preview-image">
          <img key={preview.image} src={preview.image} alt={preview.alt}
            onError={event => recoverPreview(event.currentTarget, preview.image)} />
          <div className="preview-controls">
            {project?.phone && <div className="device-picker">
              <button aria-pressed={!mobile} onClick={() => setMobile(false)}><Icon name="desktop"/>{profile.desktop}</button>
              <button aria-pressed={mobile} onClick={() => setMobile(true)}><Icon name="mobile"/>{profile.mobile}</button>
            </div>}
            <a href={preview.image} target="_blank" rel="noopener">{profile.full}<Icon name="external" /></a>
          </div>
        </div>}
      </>}
    </section>
  </dialog>;
}
