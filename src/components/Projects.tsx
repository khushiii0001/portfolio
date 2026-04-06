import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { portfolioData } from '../data';

function isValidHref(href: string | undefined): href is string {
  return Boolean(href && href !== '#' && /^https?:\/\//i.test(href));
}

function liveLinkLabel(url: string): string {
  if (/huggingface\.co/i.test(url)) return 'Hugging Face';
  if (/netlify\.app/i.test(url)) return 'Live site';
  if (/vercel\.app/i.test(url)) return 'Live site';
  return 'Website';
}

const ctaClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/45 bg-zinc-950/90 px-4 py-2.5 text-sm font-medium text-sky-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition hover:border-sky-300/70 hover:bg-sky-500/10 hover:text-sky-200';

function StatFallbackPanel({
  project,
}: {
  project: (typeof portfolioData.projects)[number];
}) {
  return (
    <div className="flex min-h-[260px] flex-col justify-between bg-gradient-to-br from-zinc-950 via-zinc-900 to-red-950/35 p-6 md:min-h-[320px] md:p-8">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-400/80">
          Project preview
        </p>
        <p className="project-title-red mt-3 text-2xl font-semibold leading-tight md:text-3xl">
          {project.name}
        </p>
        <p className="mt-3 truncate font-mono text-xs text-zinc-500">{project.urlBar}</p>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3">
        {project.stats.map((s, i) => (
          <div
            key={i}
            className="rounded-lg border border-red-500/25 bg-black/40 px-3 py-2.5 backdrop-blur-sm"
          >
            <span className="text-base sm:text-lg">{s.icon}</span>
            <div className="mt-0.5 text-sm font-semibold text-zinc-100">{s.value}</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LiveSiteEmbed({
  url,
  projectName,
  urlBar,
}: {
  url: string;
  projectName: string;
  urlBar: string;
}) {
  return (
    <div className="flex flex-col bg-zinc-950">
      <div className="flex items-center gap-3 border-b border-red-500/20 bg-zinc-900/95 px-3 py-2.5 md:px-4">
        <div className="flex shrink-0 gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/10 bg-black/50 px-2.5 py-1.5">
          <span
            className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]"
            aria-hidden
          />
          <span className="truncate font-mono text-[10px] text-zinc-400 md:text-xs">{urlBar}</span>
        </div>
        <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-wider text-red-400/90 sm:inline">
          Live
        </span>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-sky-500/40 bg-sky-500/10 px-2.5 py-1.5 text-[11px] font-medium text-sky-300 transition hover:border-sky-400/60 hover:bg-sky-500/20 hover:text-sky-200"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Open full site</span>
          <span className="sm:hidden">Open</span>
        </a>
      </div>

      <div className="relative w-full overflow-hidden bg-zinc-900">
        <iframe
          title={`${projectName} — live website`}
          src={url}
          className="block h-[min(52vh,560px)] min-h-[320px] w-full border-0 md:h-[min(58vh,620px)]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <p className="border-t border-red-500/15 bg-zinc-950 px-3 py-2 text-center text-[10px] leading-snug text-zinc-500">
        Embedded live site — scroll and click inside the frame. If it stays blank, the host may block
        iframes; use <strong className="text-zinc-400">Open full site</strong>.
      </p>
    </div>
  );
}

function ProjectPreviewPanel({
  project,
}: {
  project: (typeof portfolioData.projects)[number];
}) {
  const liveUrl = isValidHref(project.links.live) ? project.links.live : null;
  const screenshot = project.previewImage?.trim();

  if (liveUrl) {
    return (
      <LiveSiteEmbed
        url={liveUrl}
        projectName={project.name}
        urlBar={project.urlBar}
      />
    );
  }

  if (screenshot) {
    return (
      <img
        src={screenshot}
        alt=""
        className="h-full min-h-[260px] w-full object-cover object-top md:min-h-[320px]"
      />
    );
  }

  return <StatFallbackPanel project={project} />;
}

export function Projects() {
  const { title, subtitle } = portfolioData.projectsSection;

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(239,68,68,0.06),transparent)]" />

      <div className="mx-auto max-w-6xl px-6">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:mb-20"
        >
          <h2 className="featured-works-title text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 md:text-base">{subtitle}</p>
        </motion.header>

        <div className="flex flex-col gap-20 md:gap-28">
          {portfolioData.projects.map((project, index) => {
            const hasLive = isValidHref(project.links.live);
            const hasCode = isValidHref(project.links.code);

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className="preview-red-glow overflow-hidden rounded-2xl border border-red-500/20 bg-zinc-950 lg:col-span-7">
                  <ProjectPreviewPanel project={project} />
                </div>

                <div className="flex flex-col lg:col-span-5">
                  <p className="mb-2 font-mono text-xs text-red-400/90">
                    {String(index + 1).padStart(2, '0')} — Featured
                  </p>
                  <h3 className="project-title-red text-3xl font-bold md:text-4xl">{project.name}</h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-700/80 bg-zinc-900/60 px-2.5 py-1 text-xs text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="mt-6 text-base font-medium leading-relaxed text-zinc-200">
                    {project.summary}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                    {project.description}
                  </p>

                  <p className="mb-3 mt-8 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red-400">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-red-500/35 bg-transparent px-3 py-1.5 text-xs text-zinc-300 md:text-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <p className="mb-3 mt-8 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red-400/90">
                    Key metrics
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {project.stats.map((stat, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-zinc-700/60 bg-zinc-900/40 px-3 py-2 text-center sm:text-left"
                      >
                        <div className="text-base">{stat.icon}</div>
                        <div className="text-sm font-semibold text-zinc-100">{stat.value}</div>
                        <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-wrap gap-3">
                    {hasLive && project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className={ctaClass}
                      >
                        <ExternalLink className="h-4 w-4 shrink-0 opacity-90" />
                        {liveLinkLabel(project.links.live)}
                      </a>
                    )}
                    {hasCode && project.links.code && (
                      <a
                        href={project.links.code}
                        target="_blank"
                        rel="noreferrer"
                        className={ctaClass}
                      >
                        <Github className="h-4 w-4 shrink-0 opacity-90" />
                        Source code
                      </a>
                    )}
                    {!hasLive && !hasCode && (
                      <p className="text-sm text-zinc-500">
                        Links coming soon — happy to walk through the build.
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
