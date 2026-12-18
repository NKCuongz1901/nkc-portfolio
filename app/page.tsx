import { Download, Github, Linkedin, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/portfolio/contact-form";
import HeroLanyard from "@/components/portfolio/hero-lanyard";
import ScrollExperience from "@/components/portfolio/scroll-experience";
import TechStack from "@/components/portfolio/tech-stack";
import { profile, workExperience } from "@/lib/portfolio";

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
                <span className="title-mask"><span data-hero-line>Fixing</span></span>
                <span className="title-mask"><span data-hero-line>bugs</span></span>
                <span className="title-mask"><span className="text-accent" data-hero-line>I probably</span></span>
                <span className="title-mask"><span className="text-accent" data-hero-line>wrote.</span></span>
              </h1>
              <p className="hero-description" data-hero-reveal>I build web applications that bring together solid engineering and a little creative curiosity.</p>
              <div className="flex flex-wrap items-center gap-5" data-hero-reveal>
                <Button asChild className="primary-button"><a href="#work">View my experience</a></Button>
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
            <a href="#about" className="scroll-cue"><span className="scroll-track" aria-hidden="true" /> Scroll to discover</a>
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

        <section id="about" className="about-section section-space" aria-labelledby="about-heading" tabIndex={-1}>
          <div className="section-shell about-grid">
            <div data-reveal>
              <p className="eyebrow">A little about me</p>
              <h2 id="about-heading" className="section-title">Curiosity is<br />part of<br /><span className="text-accent">the process.</span></h2>
              <div className="about-monogram" aria-hidden="true"><span>nkc</span><span className="monogram-asterisk">✳</span></div>
            </div>
            <div className="about-content" data-reveal>
              <p className="about-lead">I’m Cuong, a software engineer who enjoys connecting the dots between how things work and how they feel.</p>
              <p>Based in Ho Chi Minh City, I build full-stack web and mobile applications with React, Next.js, React Native, NestJS and Ruby on Rails. I care about readable code, considered interfaces and the small details that make a product feel right.</p>
              <p>My experience spans reconciliation workflows, event management, payment integrations and real-time communication. I enjoy owning features end to end, collaborating with a team and turning complex requirements into useful products.</p>
              <dl className="about-facts">
                <div><dt>Education</dt><dd>Software Engineering<span>Industrial University of Ho Chi Minh City · 2021–2025</span></dd></div>
                <div><dt>Languages</dt><dd>Vietnamese & English<span>TOEIC 835 · August 2024</span></dd></div>
                <div><dt>Based in</dt><dd>Ho Chi Minh City, Vietnam</dd></div>
              </dl>
              <a href="/assets/nkCuong.pdf" download="KhacCuong_CV.pdf" className="text-link text-accent"><Download size={16} aria-hidden="true" /> Get my résumé</a>
            </div>
          </div>
        </section>

        <TechStack />

        <section id="work" className="work-section section-space" aria-labelledby="work-heading" tabIndex={-1}>
          <div className="section-shell">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Work experience</p>
                <h2 id="work-heading" className="section-title">Where I’ve<br />made an <span className="text-accent">impact.</span></h2>
              </div>
              <p className="section-intro">The teams I’ve worked with.<br />The experience I bring to what comes next.</p>
            </div>
            <ol className="experience-list">
              {workExperience.map((job) => (
                <li key={job.company} className="experience-item" data-reveal>
                  <article className="experience-entry" aria-labelledby={`${job.id}-heading`}>
                    <div className="experience-meta">
                      <p className="experience-period">
                        <time dateTime={job.startDate}>{job.startLabel}</time>
                        <span aria-hidden="true"> — </span>
                        <span className="sr-only"> to </span>
                        {job.endDate ? <time dateTime={job.endDate}>{job.endLabel}</time> : <span>{job.endLabel}</span>}
                      </p>
                      {job.current && <span className="experience-current">Current role</span>}
                    </div>
                    <div className="experience-content">
                      <h3 id={`${job.id}-heading`}>{job.company}</h3>
                      <p className="experience-role">{job.role}</p>
                      <p className="experience-summary">{job.summary}</p>
                      <ul className="experience-highlights">
                        {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                      </ul>
                      <ul className="tag-list" aria-label={`Technologies used at ${job.company}`}>
                        {job.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                      </ul>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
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
