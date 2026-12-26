import { useEffect } from 'react';
import { artDeadlines, jobLeads, jobsLastUpdated, type ArtDeadline, type JobLead } from './jobs-data';

// Private, unlisted board for Hemanth: job leads + art deadlines, updated
// weekly from src/jobs-data.json. No nav/footer link anywhere; the
// prerendered /jobs/ HTML carries noindex/nofollow and robots.txt
// disallows it. Reachable only by direct link (WhatsApp ping).

const DAY = 24 * 60 * 60 * 1000;

function ptDay(d: Date): number {
  const s = d.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  return Math.floor(new Date(`${s}T12:00:00Z`).getTime() / DAY);
}

// Calendar days left (Pacific), so "closes tomorrow" means tomorrow —
// negative once the deadline instant has passed.
function daysLeft(deadline?: string): number | null {
  if (!deadline) return null;
  const end = new Date(deadline);
  if (end.getTime() < Date.now()) return -1;
  return ptDay(end) - ptDay(new Date());
}

function fmtDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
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

function LeadCard({ lead }: { lead: JobLead }) {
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

function DeadlineCard({ item }: { item: ArtDeadline }) {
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

export default function Jobs() {
  useEffect(() => {
    document.title = 'Jobs board — Character Lab';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => { meta.remove(); };
  }, []);

  const open = jobLeads.filter((l) => (daysLeft(l.deadline) ?? 0) >= 0);
  const closedLeads = jobLeads.filter((l) => (daysLeft(l.deadline) ?? 0) < 0);
  const weeks = [...new Set(open.map((l) => l.dateFound))].sort().reverse();
  const deadlines = [...artDeadlines].sort((a, b) => a.deadline.localeCompare(b.deadline));

  return (
    <main className="mx-auto max-w-4xl px-5 py-8">
      <section className="overflow-hidden rounded-3xl bg-slateblack text-paper">
        <div className="p-7 md:p-10">
          <p className="kicker !text-marigold">Private board · Just for Hemanth</p>
          <h1 className="mt-3 text-5xl font-bold leading-[0.95] md:text-6xl">Jobs &amp; deadlines.</h1>
          <p className="mt-4 text-lg leading-relaxed">
            Fresh entry-level illustration and game-art leads, plus art-contest deadlines — updated weekly.
            This page is unlisted; the link is yours.
          </p>
          <p className="mt-3 font-sans text-sm text-paper/80">Last updated {fmtDate(jobsLastUpdated)}</p>
        </div>
        <div className="grid grid-cols-4 gap-0" aria-hidden="true">
          <div className="h-3 bg-redink" /><div className="h-3 bg-marigold" /><div className="h-3 bg-harbour" /><div className="h-3 bg-paper" />
        </div>
      </section>

      <section className="mt-10">
        <p className="kicker">Job leads</p>
        <h2 className="mt-1 text-4xl font-bold">Apply this week</h2>
        {weeks.map((week) => (
          <div key={week} className="mt-8">
            <h3 className="font-sans text-sm font-bold uppercase tracking-[0.16em] text-stone">
              Found {fmtDate(week)}
            </h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {open.filter((l) => l.dateFound === week).map((lead) => (
                <LeadCard key={lead.url} lead={lead} />
              ))}
            </div>
          </div>
        ))}
        {closedLeads.length > 0 && (
          <div className="mt-10">
            <h3 className="font-sans text-sm font-bold uppercase tracking-[0.16em] text-stone">Closed</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {closedLeads.map((lead) => <LeadCard key={lead.url} lead={lead} />)}
            </div>
          </div>
        )}
      </section>

      <section className="mt-14">
        <p className="kicker">Art deadlines</p>
        <h2 className="mt-1 text-4xl font-bold">Contests &amp; open calls</h2>
        <p className="mt-3 text-lg leading-relaxed">Soonest first. Red badge means a week or less left.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {deadlines.map((item) => <DeadlineCard key={item.url} item={item} />)}
        </div>
      </section>
    </main>
  );
}
