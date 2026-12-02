import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import {
  profile,
  services,
  experience,
  skillGroups,
  education,
  languages,
  marqueeItems,
} from "@/data";

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">{intro}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <div className="grain relative min-h-screen bg-[#050505]">
      <Navbar />
      <Hero />

      {/* marquee strip */}
      <div className="relative overflow-hidden border-y border-white/10 bg-[#0a0a0c] py-4">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
              {item}
              <span className="text-amber-400">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About"
              title="Eighteen years of getting things done."
            />
            <Reveal delay={150}>
              <div className="mt-8 flex items-center gap-5">
                <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/10 font-display text-2xl font-bold text-amber-300">
                  SA
                </span>
                <div>
                  <p className="font-semibold text-white">{profile.name}</p>
                  <p className="text-sm text-zinc-400">{profile.role}</p>
                  <p className="text-sm text-zinc-500">{profile.location}</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed text-zinc-300">{profile.summary}</p>
              <p className="mt-5 leading-relaxed text-zinc-400">
                From the trading floor of a bank in Karachi to managing
                accounts in Dubai, running a farming business, and now leading
                client projects at Tech Shark — my career has been built on one
                thing: taking ownership of the outcome, whatever it takes.
                Today that means pairing disciplined project management with
                modern tools — AI-assisted content, short-form video, and
                professional publishing — to deliver work that is fast,
                polished, and on time.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap gap-3">
                {languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-zinc-300"
                  >
                    {lang.name} · {lang.level}
                  </span>
                ))}
                <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-sm text-amber-200">
                  English · Urdu
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 border-t border-white/5 bg-[#08080a] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What I Do"
            title="Four disciplines, one standard."
            intro="Whatever the project — a client campaign, a book launch, a video series, or a full operation — it gets the same treatment: planned properly, executed cleanly, delivered on time."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 100}>
                <article className="group h-full rounded-2xl border border-white/10 bg-[#0c0c0e] p-8 transition duration-500 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-[0_20px_60px_-20px_rgba(232,182,76,0.25)]">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl font-bold text-white/10 transition group-hover:text-amber-400/30">
                      {service.tag}
                    </span>
                    <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      Service
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-zinc-400">{service.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-zinc-300"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="A career built in the field."
          intro="Seven roles, two countries, and a steady climb from junior accountant to project manager — every step adding a skill the next one needed."
        />
        <div className="relative mt-14">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-amber-400 via-white/15 to-transparent sm:left-1/2" />
          <div className="space-y-12">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={80}>
                <article
                  className={`relative pl-10 sm:w-[calc(50%-2rem)] sm:pl-0 ${
                    i % 2 === 0 ? "sm:mr-auto sm:pr-10 sm:text-right" : "sm:ml-auto sm:pl-10"
                  }`}
                >
                  <span
                    className={`absolute top-2 h-[15px] w-[15px] rounded-full border-2 border-amber-400 bg-[#050505] ${
                      i % 2 === 0
                        ? "left-0 sm:left-auto sm:-right-[2.55rem]"
                        : "left-0 sm:-left-[2.55rem]"
                    }`}
                  />
                  <div className="rounded-2xl border border-white/10 bg-[#0c0c0e] p-6 transition hover:border-amber-400/40">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
                        {job.period}
                      </span>
                      {job.current && (
                        <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-white">{job.role}</h3>
                    <p className="text-sm font-medium text-amber-200/90">{job.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{job.description}</p>
                    {job.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {job.highlights.map((h) => (
                          <li key={h} className="flex gap-2 text-sm text-zinc-400">
                            <span className="text-amber-400">→</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-24 border-t border-white/5 bg-[#08080a] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Skills"
            title="The toolkit."
            intro="Tools and disciplines picked up across 18 years — from ledgers and InDesign to CapCut and generative AI."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#0c0c0e] p-6">
                  <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
                  <div className="mt-1 h-0.5 w-10 bg-amber-400" />
                  <ul className="mt-5 space-y-2.5">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2 text-sm text-zinc-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="The foundation."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {education.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <div className="group h-full rounded-2xl border border-white/10 bg-[#0c0c0e] p-6 transition hover:border-amber-400/50">
                <p className="font-display text-3xl font-bold text-amber-300">{item.year}</p>
                <h3 className="mt-3 font-semibold leading-snug text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-zinc-500">{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 border-t border-white/5 bg-[#08080a] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-br from-amber-400/10 via-[#0c0c0e] to-[#0c0c0e] p-8 sm:p-14">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
                Contact
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                Have a project in mind? Let&apos;s make it happen.
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-zinc-400">
                Whether it&apos;s a publishing project, a video series, or an
                operation that needs a steady hand — I reply fast and I
                deliver on time.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <a
                  href={profile.emailHref}
                  className="rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:border-amber-400/50"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Email</p>
                  <p className="mt-2 break-all font-medium text-white">{profile.email}</p>
                </a>
                <a
                  href={profile.phoneHref}
                  className="rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:border-amber-400/50"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Phone / WhatsApp</p>
                  <p className="mt-2 font-medium text-white">{profile.phone}</p>
                </a>
                <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Based in</p>
                  <p className="mt-2 font-medium text-white">{profile.location}</p>
                  <p className="text-sm text-zinc-500">Working across PK &amp; UAE</p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={profile.emailHref}
                  className="rounded-full bg-amber-400 px-7 py-3.5 text-sm font-bold text-black transition hover:bg-amber-300"
                >
                  Send an Email
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-amber-400/60 hover:text-amber-300"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-zinc-500 sm:flex-row sm:px-8">
          <p>
            © 2026 {profile.name}. All rights reserved.
          </p>
          <p>
            Project Manager · Karachi, Pakistan —{" "}
            <a href="#top" className="text-amber-300 transition hover:text-amber-200">
              Back to top ↑
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
