import Image from "next/image";
import { CopyEmailButton } from "./copy-email-button";

const frontend = ["TypeScript", "React", "Next.js", "Vite", "Tailwind CSS"];
const backend = ["Node.js", "Hono", "PHP / Laravel", "Ruby on Rails"];
const cloud = ["AWS Lambda", "API Gateway", "S3", "CloudFront", "Docker", "Terraform"];
const database = ["PostgreSQL", "MySQL", "Drizzle ORM"];
const learning = [
  "Kubernetes",
  "Cloud Architecture",
  "Scalable System Design",
  "Production Operations",
];

const projects = [
  {
    name: "SaaSify",
    description:
      "A low-cost SaaS starter kit focused on AWS serverless architecture.",
    stack: [
      "React",
      "TypeScript",
      "Hono",
      "AWS Lambda",
      "API Gateway",
      "Terraform",
      "Clerk",
      "Stripe",
    ],
  },
  {
    name: "Chrome Extension for X",
    description:
      "Chrome extension that helps users create and manage response templates on X.",
    stack: ["Template management", "Search & filtering", "Quick replies", "Import / Export"],
  },
];

function PillList({ items }: { items: string[] }) {
  return (
    <ul className="pillList">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section" aria-labelledby={title.replaceAll(" ", "-").toLowerCase()}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={title.replaceAll(" ", "-").toLowerCase()}>{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="heroInner">
          <div className="heroCopy">
            <p className="status">Available for freelance engineering work</p>
            <h1>Hi there. I build modern web applications.</h1>
            <p className="lead">
              Web Engineer based in Japan, specializing in TypeScript, React,
              Next.js, and cloud technologies.
            </p>
            <div className="heroActions" aria-label="Contact links">
              <CopyEmailButton className="primaryLink" />
              <a className="secondaryLink" href="https://github.com/20yuteo">
                GitHub
              </a>
            </div>
          </div>
          <div className="heroVisual" aria-label="Developer animation">
            <Image
              src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjkxdDEwZzF2bGtzeXNoYTdmcGFkc3YyYTBueHQ4ZGl1eDV6ZjA4eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/mcsPU3SkKrYDdW3aAU/giphy.gif"
              alt="Animated developer working"
              width={360}
              height={360}
              unoptimized
              priority
            />
          </div>
        </div>
      </section>

      <div className="pageGrid">
        <Section eyebrow="About Me" title="Engineering Focus">
          <div className="focusGrid">
            <article>
              <span>Frontend</span>
              <strong>React, Next.js, TypeScript</strong>
            </article>
            <article>
              <span>Backend</span>
              <strong>Node.js, Hono, Laravel</strong>
            </article>
            <article>
              <span>Cloud</span>
              <strong>AWS Lambda, API Gateway, S3, CloudFront</strong>
            </article>
            <article>
              <span>Infrastructure</span>
              <strong>Docker, Terraform</strong>
            </article>
            <article>
              <span>Interests</span>
              <strong>SaaS, Automation, AI Applications</strong>
            </article>
          </div>
        </Section>

        <Section eyebrow="Tech Stack" title="Tools I Use">
          <div className="stackGrid">
            <article className="stackCard">
              <h3>Frontend</h3>
              <PillList items={frontend} />
            </article>
            <article className="stackCard">
              <h3>Backend</h3>
              <PillList items={backend} />
            </article>
            <article className="stackCard">
              <h3>Cloud & Infrastructure</h3>
              <PillList items={cloud} />
            </article>
            <article className="stackCard">
              <h3>Database</h3>
              <PillList items={database} />
            </article>
          </div>
        </Section>

        <Section eyebrow="Featured Projects" title="Selected Work">
          <div className="projectGrid">
            {projects.map((project) => (
              <article className="projectCard" key={project.name}>
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <PillList items={project.stack} />
              </article>
            ))}
          </div>
        </Section>

        <Section eyebrow="Currently Learning" title="Growing Into">
          <PillList items={learning} />
        </Section>

        <section className="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let&apos;s build something reliable.</h2>
          </div>
          <div className="contactLinks">
            <a href="https://github.com/20yuteo">github.com/20yuteo</a>
            <CopyEmailButton className="contactButton" label="20yuteo@gmail.com" />
          </div>
        </section>
      </div>
    </main>
  );
}
