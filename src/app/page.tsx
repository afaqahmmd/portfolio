import { profile } from "@/data/profile";
import Nav from "@/components/Nav";
import DotField from "@/components/DotField";
import Playground, { SectionTitle } from "@/components/Playground";
import Terminal from "@/components/Terminal";
import Confetti from "@/components/Confetti";

export default function Home() {
  return (
    <>
      <Nav />
      <Terminal />
      <Confetti />

      {/* Hero */}
      <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden">
        <DotField />
        <div className="pointer-events-none relative mx-auto w-full max-w-5xl px-6">
          <p className="fade-up mb-5 font-mono text-sm text-accent">
            Hi, my name is
          </p>
          <h1
            className="fade-up text-5xl font-semibold tracking-tight sm:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            {profile.name}
            <span className="text-accent">.</span>
          </h1>
          <p
            className="fade-up mt-3 text-2xl font-medium tracking-tight text-muted sm:text-4xl"
            style={{ animationDelay: "160ms" }}
          >
            {profile.role}
          </p>
          <p
            className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted"
            style={{ animationDelay: "240ms" }}
          >
            {profile.tagline}
          </p>
          <div
            className="fade-up pointer-events-auto mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href="#projects"
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-muted"
            >
              Get in touch
            </a>
          </div>
          <p
            className="fade-up mt-14 hidden text-xs text-muted sm:block"
            style={{ animationDelay: "400ms" }}
          >
            Psst — move your cursor, click around, or press <span className="kbd">`</span> for a
            terminal.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-32 px-6 pb-32">
        {/* About */}
        <section id="about" className="scroll-mt-20">
          <SectionTitle n="01" title="About" />
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div>
              <h3 className="mb-4 text-sm font-medium">Tools I reach for</h3>
              <ul className="flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <h3 className="mb-2 mt-8 text-sm font-medium">Education</h3>
              <p className="text-sm text-muted">
                {profile.education.degree}
                <br />
                {profile.education.school}
                <span className="font-mono text-xs"> · {profile.education.period}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="work" className="scroll-mt-20">
          <SectionTitle n="02" title="Experience" />
          <ol className="divide-y divide-line">
            {profile.experience.map((job) => (
              <li
                key={job.title + job.company}
                className="group grid gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-8"
              >
                <span className="font-mono text-sm text-muted">{job.period}</span>
                <div>
                  <h3 className="font-medium">
                    {job.title}{" "}
                    <span className="text-muted">
                      · <span className="transition-colors group-hover:text-accent">{job.company}</span>
                    </span>
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{job.summary}</p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Clients */}
        <section id="clients" className="scroll-mt-20">
          <SectionTitle n="03" title="Active clients & projects" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.clients.map((c) => (
              <li key={c.name}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-card/50 px-5 py-4 transition-all hover:-translate-y-1 hover:border-muted"
                >
                  <div className="min-w-0">
                    <h3 className="font-medium">{c.name}</h3>
                    <p className="mt-1 truncate font-mono text-xs text-muted">
                      {c.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </p>
                  </div>
                  <span className="text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20">
          <SectionTitle n="04" title="Selected projects" />
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.projects.map((p) => {
              const Card = p.href ? "a" : "div";
              return (
              <Card
                key={p.name}
                {...(p.href ? { href: p.href, target: "_blank", rel: "noreferrer" } : {})}
                className="group flex flex-col rounded-xl border border-line bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-muted"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-medium">{p.name}</h3>
                  {p.href && (
                    <span className="text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">
                      ↗
                    </span>
                  )}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Card>
              );
            })}
          </div>
        </section>

        <Playground />

        {/* Contact */}
        <section id="contact" className="scroll-mt-20">
          <SectionTitle n="06" title="Contact" />
          <div className="rounded-2xl border border-line p-8 sm:p-12">
            <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build something together.
            </h3>
            <p className="mt-4 max-w-lg text-muted">
              I&apos;m open to new opportunities, collaborations, or just a good chat about tech. My
              inbox is always open.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                {profile.email}
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-muted"
                >
                  Résumé
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
          <p>
            © {profile.year} {profile.name}
          </p>
          <ul className="flex gap-5">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs">↑↑↓↓←→←→BA</p>
        </div>
      </footer>
    </>
  );
}
