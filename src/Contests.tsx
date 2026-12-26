import { artDeadlines, jobsLastUpdated } from './jobs-data';
import { BoardHero, BoardSection, DeadlineCard, daysLeft, usePrivatePage } from './board-shared';

// Private, unlisted art-contests board for Hemanth (job leads live on the
// sibling /jobs/ page). See board-shared.tsx for the privacy pattern.

export default function Contests() {
  usePrivatePage('Contests board — Character Lab');

  const sorted = [...artDeadlines].sort((a, b) => a.deadline.localeCompare(b.deadline));
  const open = sorted.filter((d) => (daysLeft(d.deadline) ?? 0) >= 0);
  const closed = sorted.filter((d) => (daysLeft(d.deadline) ?? 0) < 0);

  return (
    <main className="mx-auto max-w-4xl px-5 py-8">
      <BoardHero
        title="Art contests."
        intro="Contests and open calls worth entering, soonest deadline first — updated weekly. This page is unlisted; the link is yours."
        lastUpdated={jobsLastUpdated}
        crossTo="/jobs/"
        crossLabel="💼 Job leads →"
      />

      <BoardSection kicker="Art deadlines" heading="Contests & open calls">
        <p className="mt-3 text-lg leading-relaxed">Soonest first. Red badge means a week or less left.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {open.map((item) => <DeadlineCard key={item.url} item={item} />)}
        </div>
        {closed.length > 0 && (
          <div className="mt-10">
            <h3 className="font-sans text-sm font-bold uppercase tracking-[0.16em] text-stone">Closed</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {closed.map((item) => <DeadlineCard key={item.url} item={item} />)}
            </div>
          </div>
        )}
      </BoardSection>
    </main>
  );
}
