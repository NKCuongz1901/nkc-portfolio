import { ArrowUpRight, Braces, GitBranch, Workflow } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiAmazonec2, SiAmazons3, SiAmazonwebservices, SiAwslambda,
  SiDocker, SiExpress, SiFastify, SiFastlane, SiGooglecloudstorage,
  SiJavascript, SiMongodb, SiNestjs, SiNextdotjs, SiPostgresql,
  SiPrisma, SiReact, SiRedux, SiReduxsaga, SiRubyonrails, SiTypescript,
} from "react-icons/si";
import { techStack } from "@/lib/portfolio";

const toolIcons: Record<string, IconType> = {
  JavaScript: SiJavascript, TypeScript: SiTypescript,
  React: SiReact, "Next.js": SiNextdotjs, "Redux Toolkit": SiRedux,
  "Redux Saga": SiReduxsaga, "React Native": SiReact,
  "Express.js": SiExpress, Fastify: SiFastify, NestJS: SiNestjs,
  "Ruby on Rails": SiRubyonrails, MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql, Prisma: SiPrisma, Docker: SiDocker,
  Fastlane: SiFastlane, "AWS S3": SiAmazons3, "AWS EC2": SiAmazonec2,
  "AWS Lambda": SiAwslambda, "Google Cloud Storage": SiGooglecloudstorage,
};

const cloudDescriptions: Record<string, string> = {
  "AWS S3": "Object storage",
  "AWS EC2": "Compute",
  "AWS Lambda": "Serverless",
  "Google Cloud Storage": "Object storage",
};

function StackArtwork({ category }: { category: string }) {
  if (category === "frontend") return (
    <div className="stack-react-art" aria-hidden="true">
      <div className="stack-orbit" data-stack-orbit>
        <span className="stack-orbit-node node-next"><SiNextdotjs /></span>
        <span className="stack-orbit-node node-redux"><SiRedux /></span>
        <span className="stack-orbit-dot" />
      </div>
      <SiReact className="stack-react-mark" />
      <span className="stack-art-cross">+</span>
      <span className="stack-art-caption">from idea to interaction</span>
    </div>
  );
  if (category === "mobile") return (
    <div className="stack-phone" aria-hidden="true">
      <span className="stack-phone-camera" />
      <SiReact />
      <span className="stack-phone-line" /><span className="stack-phone-line short" />
      <span className="stack-phone-home" />
    </div>
  );
  if (category === "backend") return <Braces className="stack-backend-art" strokeWidth={0.7} aria-hidden="true" />;
  if (category === "databases") return (
    <div className="stack-data-art" aria-hidden="true"><span /><span /><span /></div>
  );
  if (category === "tools") return (
    <div className="stack-delivery-art" aria-hidden="true">
      <span><GitBranch /></span><i /><span><SiDocker /></span><i /><span><ArrowUpRight /></span>
    </div>
  );
  return null;
}

export default function TechStack() {
  return (
    <section id="techstack" className="stack-section section-shell section-space" aria-labelledby="techstack-heading" tabIndex={-1}>
      <div className="stack-section-heading" data-reveal>
        <div>
          <p className="eyebrow"><span className="stack-label-mark" aria-hidden="true">✳</span> Tech stack / My toolbox</p>
          <h2 id="techstack-heading" className="section-title">Different tools.<br /><span className="stack-heading-accent">Same curiosity.<svg viewBox="0 0 500 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12Q240 -2 496 8M180 15Q340 5 475 12" /></svg></span></h2>
        </div>
        <p className="stack-section-intro">From the first interaction<br />to the cloud behind it.<span>A few things I like to build with.</span></p>
      </div>

      <div className="stack-board">
        {techStack.map((group, index) => (
          <article key={group.id} className={`stack-card stack-card-${group.id}`} aria-labelledby={`stack-${group.id}`} data-reveal>
            <div className="stack-card-topline"><span>{String(index + 1).padStart(2, "0")} / {group.id === "cloud" ? "Infrastructure" : "Toolkit"}</span><span aria-hidden="true">+</span></div>
            <div className="stack-card-heading">
              <h3 id={`stack-${group.id}`}>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <StackArtwork category={group.id} />
            {group.id === "cloud" && <SiAmazonwebservices className="stack-aws-mark" aria-hidden="true" />}
            <ul className={group.id === "cloud" ? "stack-cloud-services" : "stack-tool-list"} aria-label={group.title}>
              {group.tools.map((tool) => {
                const Icon = toolIcons[tool] ?? Workflow;
                return <li key={tool}><Icon aria-hidden="true" /><span>{tool}{group.id === "cloud" && <small>{cloudDescriptions[tool]}</small>}</span></li>;
              })}
            </ul>
          </article>
        ))}
      </div>
      <div className="stack-board-footer" data-reveal><span><span className="stack-status-dot" aria-hidden="true" /> Always learning. Always building.</span><span aria-hidden="true">&lt; / &gt;</span></div>
    </section>
  );
}
