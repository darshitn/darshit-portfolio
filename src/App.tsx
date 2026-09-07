import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import Nav from "./components/Nav";
import CursorGlow from "./components/CursorGlow";
import Ticker from "./components/Ticker";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import About from "./sections/About";
import Stack from "./sections/Stack";
import Exploring from "./sections/Exploring";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { tickerItems } from "./data/site";

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen bg-void text-chalk antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        {/* Film grain over everything, under the nav */}
        <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[70] opacity-[0.05]" />

        <CursorGlow />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Ticker items={tickerItems} />
          <Work />
          <About />
          <Stack />
          <Exploring />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
    </LazyMotion>
  );
}
