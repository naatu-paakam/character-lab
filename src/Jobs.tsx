import { jobLeads, jobsLastUpdated } from './jobs-data';
import { BoardHero, BoardSection, LeadCard, daysLeft, fmtDate, usePrivatePage } from './board-shared';

// Private, unlisted job-leads board for Hemanth (art contests live on the
// sibling /contests/ page). See board-shared.tsx for the privacy pattern.

export default function Jobs() {
  usePrivatePage('Jobs board — Character Lab');

  const open = jobLeads.filter((l) => (daysLeft(l.deadline) ?? 0) >= 0);
  const closedLeads = jobLeads.filter((l) => (daysLeft(l.deadline) ?? 0) < 0);
  const weeks = [...new Set(open.map((l) => l.dateFound))].sort().reverse();

  return (
    <main className="mx-auto max-w-4xl px-5 py-8">
      <BoardHero
        title="Job leads."
        intro="Fresh entry-level illustration and game-art leads, updated weekly. This page is unlisted; the link is yours."
        lastUpdated={jobsLastUpdated}
        crossTo="/contests/"
        crossLabel="🎨 Art contests →"
      />

      <BoardSection kicker="Job leads" heading="Apply this week">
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
      </BoardSection>
    </main>
  );
}
