import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Copy,
  Check,
  FileText,
  ArrowDown,
} from 'lucide-react';
import { portfolioData } from '../data';

const contactBtnClass =
  'inline-flex max-w-full min-w-0 items-center gap-2 rounded-lg border border-sky-500/35 bg-slate-950/90 px-4 py-2.5 text-sm font-medium text-sky-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-sky-400/50 hover:bg-slate-900 hover:text-sky-200';

function BioParagraph({
  segments,
}: {
  segments: { text: string; bold?: boolean; accent?: boolean }[];
}) {
  return (
    <p className="text-[15px] leading-relaxed text-slate-200/95 md:text-base">
      {segments.map((s, i) => {
        if (s.accent) {
          return (
            <span key={i} className="font-semibold text-sky-400">
              {s.text}
            </span>
          );
        }
        if (s.bold) {
          return (
            <strong key={i} className="font-semibold text-white">
              {s.text}
            </strong>
          );
        }
        return <span key={i}>{s.text}</span>;
      })}
    </p>
  );
}

function TypewriterRoles() {
  const roles = [
    "Software Development Engineer",
    "Backend Developer",
    "Cloud & Infrastructure",
    "Full-Stack Developer"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer: number;

    if (isDeleting) {
      if (text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        timer = window.setTimeout(() => {
          setText(text.slice(0, -1));
        }, 30); // delete speed
      }
    } else {
      if (text === currentRole) {
        timer = window.setTimeout(() => {
          setIsDeleting(true);
        }, 2000); // pause 2s
      } else {
        timer = window.setTimeout(() => {
          setText(currentRole.slice(0, text.length + 1));
        }, 80); // typing speed
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <>
      {text}
      <span className="animate-pulse opacity-70">|</span>
    </>
  );
}

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const phoneDigits = portfolioData.basics.phone.replace(/\D/g, '');
  const hasPhone = phoneDigits.length > 0;
  const email = portfolioData.basics.email;
  const emailSubject = encodeURIComponent('Portfolio inquiry');
  const mailtoHref = `mailto:${email}?subject=${emailSubject}`;
  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${emailSubject}`;
  const avatarSrc = portfolioData.basics.avatarSrc?.trim();
  const showAvatar = Boolean(avatarSrc) && !avatarFailed;
  const resumeUrl = portfolioData.basics.resumeUrl?.trim();
  const initials = portfolioData.basics.name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="hero-neon-backdrop pointer-events-none absolute inset-0" />
      <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-[0.85]" />
      <div className="bg-hero-stars pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="shrink-0"
          >
            <div className="hero-avatar-ring relative h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-slate-800 to-slate-950 md:h-40 md:w-40">
              {showAvatar ? (
                <img
                  src={avatarSrc}
                  alt={portfolioData.basics.name}
                  className="h-full w-full object-cover"
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-900/50 to-violet-950/60 font-mono text-3xl font-bold text-sky-200/90 md:text-4xl">
                  {initials}
                </div>
              )}
            </div>
          </motion.div>

          <div className="min-w-0 flex-1 text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.45 }}
              className="hero-name-neon text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {portfolioData.basics.name}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45 }}
              className="hero-title-glow mt-3 font-mono text-lg font-semibold tracking-wide sm:text-xl md:text-2xl"
            >
              <TypewriterRoles />
            </motion.h2>

            {portfolioData.basics.tagline && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.45 }}
                className="mt-3 text-sm text-slate-400 md:text-base"
              >
                {portfolioData.basics.tagline}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.45 }}
              className="mx-auto mt-8 max-w-2xl space-y-4 text-left lg:mx-0 lg:max-w-none"
            >
              {portfolioData.basics.heroBio.map((segments, i) => (
                <div key={i}>
                  <BioParagraph segments={segments} />
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.45 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <div className={contactBtnClass}>
                <Mail className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
                <a
                  href={gmailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 flex-1 truncate hover:text-sky-200"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="shrink-0 rounded p-1 text-sky-400 transition-colors hover:bg-white/10 hover:text-sky-200"
                  aria-label={copied ? 'Copied' : 'Copy email'}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href={portfolioData.basics.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className={contactBtnClass}
              >
                <Linkedin className="h-4 w-4 shrink-0" />
                LinkedIn
              </a>

              <a
                href={portfolioData.basics.links.github}
                target="_blank"
                rel="noreferrer"
                className={contactBtnClass}
              >
                <Github className="h-4 w-4 shrink-0" />
                GitHub
              </a>

              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={contactBtnClass}
                >
                  <FileText className="h-4 w-4 shrink-0" />
                  Resume
                </a>
              ) : null}

              {hasPhone ? (
                <a
                  href={`tel:+91${phoneDigits}`}
                  className={contactBtnClass}
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  +91 {phoneDigits.slice(0, 5)} {phoneDigits.slice(5)}
                </a>
              ) : null}
            </motion.div>

            <p className="mt-3 text-center text-[11px] text-slate-500 lg:text-left">
              <a
                href={mailtoHref}
                className="underline decoration-slate-600 underline-offset-2 hover:text-slate-400"
              >
                Open in desktop mail app
              </a>{' '}
              instead of Gmail
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono lg:justify-start"
            >
              {portfolioData.basics.stats.map((stat) => (
                <span
                  key={stat}
                  className="rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1 text-slate-400"
                >
                  {stat}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="relative z-10 mt-14 flex flex-col items-center gap-2 text-sm text-slate-500"
      >
        <span>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="h-4 w-4 text-sky-500/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
