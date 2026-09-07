import { useEffect, useState } from "react";
import { site } from "../data/site";

export default function Footer() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { hour12: false, timeStyle: "medium" }));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer id="footer" className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-6 py-8 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-dim md:flex-row md:text-left">
        <p>© 2026 {site.name}</p>
        <p>designed &amp; engineered from scratch — react · typescript · vite · tailwind</p>
        <p>
          local{" "}
          <time dateTime={time}>{time}</time>
        </p>
      </div>
    </footer>
  );
}
