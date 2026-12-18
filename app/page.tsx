import Image from "next/image";
import { Code2, Download, Github, Layers3, Linkedin, MapPin, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/portfolio/contact-form";
import HeroLanyard from "@/components/portfolio/hero-lanyard";
import ScrollExperience from "@/components/portfolio/scroll-experience";
import { expertise, profile, projects } from "@/lib/portfolio";

export default function Home() {
  return (
    <main id="main-content">
      <ScrollExperience>
        <section id="home" className="hero section-shell" aria-labelledby="hero-heading" tabIndex={-1}>
          <div className="hero-topline" data-hero-reveal>
            <span className="eyebrow">Software engineer & creative thinker</span>
            <span className="hero-location"><MapPin size={14} aria-hidden="true" /> Ho Chi Minh City, VN</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow text-accent" data-hero-reveal>Hello, I’m Khac Cuong</p>
              <h1 id="hero-heading" className="hero-title">
                <span className="title-mask"><span data-hero-line>Thoughtful</span></span>
                <span className="title-mask"><span data-hero-line>code.</span></span>
                <span className="title-mask"><span className="text-accent" data-hero-line>Playful</span></span>
                <span className="title-mask"><span className="text-accent" data-hero-line>experiences.</span></span>
              </h1>
              <p className="hero-description" data-hero-reveal>I build web applications that bring together solid engineering and a little creative curiosity.</p>
              <div className="flex flex-wrap items-center gap-5" data-hero-reveal>
                <Button asChild className="primary-button"><a href="#work">Explore my work</a></Button>
                <a href="/assets/nkCuong.pdf" download="KhacCuong_CV.pdf" className="text-link"><Download size={16} aria-hidden="true" /> Download CV</a>
              </div>
            </div>
            <div className="hero-object" data-hero-reveal>
              <div className="object-orbit orbit-one" aria-hidden="true" />
              <div className="object-orbit orbit-two" aria-hidden="true" />
              <span className="object-cross cross-top" aria-hidden="true">+</span>
              <span className="object-cross cross-bottom" aria-hidden="true">+</span>
              <HeroLanyard />
              <div className="object-caption"><span className="eyebrow">A little bit of me</span><span className="font-mono text-xs text-muted">Made to interact.</span></div>
            </div>
          </div>
          <div className="hero-bottom" data-hero-reveal>
            <a href="#work" className="scroll-cue"><span className="scroll-track" aria-hidden="true" /> Scroll to discover</a>
            <div className="flex gap-6">
              <a href={profile.github} target="_blank" rel="noreferrer" className="small-link">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="small-link">LinkedIn</a>
            </div>
          </div>
        </section>

        <div className="discipline-strip" aria-label="Focus areas">
          <div className="section-shell flex flex-wrap items-center justify-between gap-x-5 gap-y-4">
            <span>Design with intent</span><span className="strip-star" aria-hidden="true">✳</span>
            <span>Build with care</span><span className="strip-star" aria-hidden="true">✳</span>
            <span>Keep exploring</span><span className="strip-star last-star" aria-hidden="true">✳</span>
          </div>
        </div>

        <section id="work" className="section-shell section-space" aria-labelledby="work-heading" tabIndex={-1}>
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">Selected work</p><h2 id="work-heading" className="section-title">Ideas, brought<br />to <span className="text-accent">life.</span></h2></div>
            <p className="section-intro">A selection of things I’ve built.<br />From everyday tools to real-time connections.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article key={project.title} className={`project ${index === 0 ? "project-featured" : ""}`} data-reveal>
                <div className={`project-visual ${project.theme}`}>
                  <div className="project-visual-label"><span>{project.category}</span><Code2 size={17} aria-hidden="true" /></div>
                  <div className="project-browser">
                    <div className="project-browser-bar"><span className="browser-mark" aria-hidden="true" /><span>{project.previewLabel}</span><span aria-hidden="true">⌘</span></div>
                    <Image src={project.image} alt={project.alt} width={1920} height={1080} sizes={index === 0 ? "(min-width: 1200px) 1100px, 92vw" : "(min-width: 1200px) 550px, 92vw"} className="project-image" />
                  </div>
                  <span className="project-visual-word" aria-hidden="true">{project.visualWord}</span>
                </div>
                <div className="project-copy">
                  <div><p className="eyebrow">{project.category}</p><h3>{project.title}</h3></div>
                  <p className="project-description">{project.description}</p>
                  <ul className="tag-list" aria-label={`${project.title} technologies`}>{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                  <div className="project-actions">
                    <details className="project-details">
                      <summary>Behind the build <Plus size={16} aria-hidden="true" /></summary>
                      <div className="project-details-content"><p>{project.details}</p><p><strong>Focus:</strong> {project.focus}</p></div>
                    </details>
                    <div className="flex flex-wrap gap-5">
                      {project.live && <a className="text-link" href={project.live} target="_blank" rel="noreferrer">Live demo</a>}
                      <a className="text-link" href={project.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> Source code<span className="sr-only"> for {project.title}</span></a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section section-space" aria-labelledby="about-heading" tabIndex={-1}>
          <div className="section-shell about-grid">
            <div data-reveal>
              <p className="eyebrow">A little about me</p>
              <h2 id="about-heading" className="section-title">Curiosity is<br />part of<br /><span className="text-accent">the process.</span></h2>
              <div className="about-monogram" aria-hidden="true"><span>nkc</span><span className="monogram-asterisk">✳</span></div>
            </div>
            <div className="about-content" data-reveal>
              <p className="about-lead">I’m Cuong, a software engineer who enjoys connecting the dots between how things work and how they feel.</p>
              <p>Based in Ho Chi Minh City, I build full-stack web applications with React, Next.js and Node.js. I care about readable code, considered interfaces and the small details that make a product feel right.</p>
              <p>My projects span retail management, real-time messaging and e-commerce. Each one is a chance to solve a different problem, learn something new and make the next version better.</p>
              <dl className="about-facts">
                <div><dt>Education</dt><dd>Software Engineering<span>Industrial University of Ho Chi Minh City · 2020–2024</span></dd></div>
                <div><dt>Languages</dt><dd>Vietnamese & English<span>TOEIC 835 · 2024</span></dd></div>
                <div><dt>Based in</dt><dd>Ho Chi Minh City, Vietnam</dd></div>
              </dl>
              <a href="/assets/nkCuong.pdf" download="KhacCuong_CV.pdf" className="text-link text-accent"><Download size={16} aria-hidden="true" /> Get my résumé</a>
            </div>
          </div>
        </section>

        <section id="expertise" className="section-shell section-space" aria-labelledby="expertise-heading" tabIndex={-1}>
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">What I bring</p><h2 id="expertise-heading" className="section-title">From interface<br />to <span className="text-accent">infrastructure.</span></h2></div>
            <p className="section-intro">A practical toolkit.<br />An eye for the experience.</p>
          </div>
          <div className="expertise-list">
            {expertise.map((item, index) => (
              <div key={item.title} className="expertise-row" data-reveal>
                <div className="expertise-name">{index === 0 ? <Code2 aria-hidden="true" /> : index === 1 ? <Layers3 aria-hidden="true" /> : <Plus aria-hidden="true" />}<h3>{item.title}</h3></div>
                <div><p>{item.description}</p><ul className="tag-list">{item.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section section-space" aria-labelledby="contact-heading" tabIndex={-1}>
          <div className="section-shell">
            <div className="contact-heading" data-reveal><p className="eyebrow">Have something in mind?</p><h2 id="contact-heading">Let’s make<br /><span className="text-accent">it happen.</span><span className="contact-star" aria-hidden="true">✳</span></h2></div>
            <div className="contact-grid">
              <div className="contact-info" data-reveal>
                <p>A project, an opportunity, or just a hello.<br />I’d love to hear from you.</p>
                <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
                <a className="small-link w-fit" href="tel:+84369623925">(+84) 369 623 925</a>
                <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a><a href={profile.facebook} target="_blank" rel="noreferrer">Facebook</a></div>
              </div>
              <div data-reveal><ContactForm /></div>
            </div>
            <footer className="site-footer"><a href="#home" className="wordmark" aria-label="NKCuong, back to home">nkc<span>.</span></a><p>© {new Date().getFullYear()} Khac Cuong</p><a href="#home" className="small-link">Back to top</a></footer>
          </div>
        </section>
      </ScrollExperience>
    </main>
  );
}
