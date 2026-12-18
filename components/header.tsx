"use client";

import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { navigation } from "@/lib/portfolio";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const selectedSection = useRef<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string = "home";
      for (const item of navigation) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.38) current = item.id;
      }
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (distance > 0 && window.scrollY >= distance - 4) current = "contact";
      setActive(current);
      if (progress.current) progress.current.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1200px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="site-header">
      <div className="section-shell header-inner">
        <a href="#home" className="wordmark" aria-label="NKCuong, home">nkc<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.id} href={`#${item.id}`} className={active === item.id ? "is-active" : ""} aria-current={active === item.id ? "location" : undefined}>{item.label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">Let’s talk<span aria-hidden="true">✳</span></a>
        <div className="xl:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="mobile-menu-trigger" aria-label="Open navigation"><Menu size={24} aria-hidden="true" /></SheetTrigger>
            <SheetContent className="mobile-sheet" onCloseAutoFocus={(event) => {
              if (selectedSection.current) { event.preventDefault(); document.getElementById(selectedSection.current)?.focus({ preventScroll: true }); selectedSection.current = null; }
            }}>
              <SheetTitle className="text-white">Explore</SheetTitle>
              <SheetDescription>Thoughtful code. Playful experiences.</SheetDescription>
              <nav aria-label="Mobile navigation" className="mobile-nav">
                {navigation.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} onClick={() => { selectedSection.current = item.id; setOpen(false); }}>{item.label}</a>)}
              </nav>
              <p className="eyebrow mt-auto">Khac Cuong · Software engineer</p>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
    </header>
  );
}
