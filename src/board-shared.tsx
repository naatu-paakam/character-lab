import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { ArtDeadline, JobLead } from './jobs-data';

// Shared pieces for Hemanth's two private, unlisted boards: /jobs/ (job
// leads) and /contests/ (art contests & deadlines), both fed by the single
// src/jobs-data.json. No nav/footer link anywhere; the prerendered HTML
// carries noindex/nofollow and robots.txt disallows both. Reachable only
// by direct link (WhatsApp ping), plus the private cross-link between them.

const DAY = 24 * 60 * 60 * 1000;

function ptDay(d: Date): number {
  const s = d.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  return Math.floor(new Date(`${s}T12:00:00Z`).getTime() / DAY);
}

// Calendar days left (Pacific), so "closes tomorrow" means tomorrow —
// negative once the deadline instant has passed.
export function daysLeft(deadline?: string): number | null {
  if (!deadline) return null;
  const end = new Date(deadline);
  if (end.getTime() < Date.now()) return -1;
  return ptDay(end) - ptDay(new Date());
}

export function fmtDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
}

export function usePrivatePage(title: string) {
  useEffect(() => {
    document.title = title;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => { meta.remove(); };
  }, [title]);
}

export function BoardHero({ title, intro, lastUpdated, crossTo, crossLabel }: {
  title: string;
  intro: string;
  lastUpdated: string;
  crossTo: string;
  crossLabel: string;
}) {
  return (
    <section className="overflow-hidden rounded-3xl bg-slateblack text-paper">
      <div className="p-7 md:p-10">
        <p className="kicker !text-marigold">Private board · Just for Hemanth</p>
        <h1 className="mt-3 text-5xl font-bold leading-[0.95] md:text-6xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed">{intro}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            to={crossTo}
            className="inline-flex min-h-[44px] items-center rounded-full border border-paper/40 px-4 py-2 font-sans text-sm font-bold text-paper"
          >
            {crossLabel}
          </Link>
          <p className="font-sans text-sm text-paper/80">Last updated {fmtDate(lastUpdated)}</p>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-0" aria-hidden="true">
        <div className="h-3 bg-redink" /><div className="h-3 bg-marigold" /><div className="h-3 bg-harbour" /><div className="h-3 bg-paper" />
      </div>
    </section>
  );
}

export function BoardSection({ kicker, heading, children }: {
  kicker: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10">
      <p className="kicker">{kicker}</p>
      <h2 className="mt-1 text-4xl font-bold">{heading}</h2>
      {children}
    </section>
  );
}

function DeadlineBadge({ deadline, label }: { deadline?: string; label?: string }) {
  const left = daysLeft(deadline);
  if (!deadline || left === null) return null;
  if (left < 0) {
    return <span className="rounded-full bg-stone px-3 py-1 font-sans text-xs font-bold uppercase tracking-widest text-white">Closed</span>;
  }
  const urgent = left <= 7;
  const text = left === 0 ? 'Closes today' : left === 1 ? 'Closes tomorrow' : `Closes in ${left} days`;
  return (
    <span className={`rounded-full px-3 py-1 font-sans text-xs font-bold uppercase tracking-widest text-white ${urgent ? 'bg-redink' : 'bg-harbour'}`}>
      {text}{label ? ` · ${label}` : ''}
    </span>
  );
}

function ApplyButton({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-alt mt-4 flex min-h-[52px] w-full items-center justify-center text-base sm:w-auto sm:px-8"
    >
      {label} →
    </a>
  );
}

export function LeadCard({ lead }: { lead: JobLead }) {
  const closed = (daysLeft(lead.deadline) ?? 0) < 0;
  return (
    <article className={`card ${closed ? 'opacity-60' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="kicker">{lead.company}</p>
        <DeadlineBadge deadline={lead.deadline} label={lead.deadlineLabel} />
      </div>
      <h3 className="mt-1 text-2xl font-bold leading-tight md:text-3xl">{lead.title}</h3>
      <p className="mt-1 font-sans text-sm text-stone">
        {lead.location}{lead.pay ? <> · <strong className="text-ink">{lead.pay}</strong></> : null}
      </p>
      <p className="mt-3 leading-relaxed">{lead.why}</p>
      {lead.note && <p className="mt-2 font-sans text-sm font-bold text-redink">{lead.note}</p>}
      {!closed && <ApplyButton url={lead.url} label="Apply" />}
    </article>
  );
}

export function DeadlineCard({ item }: { item: ArtDeadline }) {
  const closed = (daysLeft(item.deadline) ?? 0) < 0;
  return (
    <article className={`card ${closed ? 'opacity-60' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="kicker">{item.org}</p>
        <DeadlineBadge deadline={item.deadline} label={item.deadlineLabel} />
      </div>
      <h3 className="mt-1 text-2xl font-bold leading-tight md:text-3xl">{item.name}</h3>
      <p className="mt-2 leading-relaxed">{item.detail}</p>
      {item.note && <p className="mt-2 font-sans text-sm font-bold text-redink">{item.note}</p>}
      {!closed && <ApplyButton url={item.url} label="Enter / details" />}
    </article>
  );
}
