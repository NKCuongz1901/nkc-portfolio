"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Hand, Pause, Play } from "lucide-react";

const Lanyard = dynamic(() => import("@/components/Lanyard/Lanyard"), { ssr: false });

function StaticCard() {
  return <div className="static-lanyard" role="img" aria-label="Khac Cuong's software engineer identity card"><div className="static-lanyard-strap" /><div className="static-id"><span className="static-id-mark">nkc.</span><div><p className="static-id-name">Khac<br />Cuong</p><p className="static-id-role">Software engineer</p></div><div className="static-id-footer"><span>Ho Chi Minh City</span><span>✳</span></div></div></div>;
}

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { console.warn("Lanyard preview unavailable:", error); this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function HeroLanyard() {
  const host = useRef<HTMLDivElement>(null);
  const [preferences, setPreferences] = useState<{ reduced: boolean; mobile: boolean } | null>(null);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);
  const handleError = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(pointer: coarse), (max-width: 767px)");
    const sync = () => setPreferences({ reduced: reduced.matches, mobile: mobile.matches });
    const visibility = () => setPageVisible(!document.hidden);
    sync();
    visibility();
    reduced.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    if (host.current) observer.observe(host.current);
    return () => { reduced.removeEventListener("change", sync); mobile.removeEventListener("change", sync); document.removeEventListener("visibilitychange", visibility); observer.disconnect(); };
  }, []);

  const showScene = preferences !== null && !preferences.reduced && !failed;

  return <div ref={host} className="lanyard-stage">
    {(!showScene || !ready) && <StaticCard />}
    {showScene && <SceneBoundary onError={handleError}><Lanyard active={visible && pageVisible && !paused} mobile={preferences.mobile} onReady={handleReady} onError={handleError} /></SceneBoundary>}
    {showScene && ready && <div className="lanyard-hint">
      {!preferences.mobile && <><Hand size={14} aria-hidden="true" /><span>Go on, give it a drag.</span><span aria-hidden="true">/</span></>}
      <button type="button" className="inline-flex min-h-11 items-center gap-2 hover:text-accent" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}{paused ? "Resume motion" : "Pause motion"}</button>
    </div>}
  </div>;
}
