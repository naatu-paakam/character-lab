import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { alternates, modernFigures, mythFigures, type Figure } from './data';
import Ramanujan from './Ramanujan';
import Jobs from './Jobs';
import Contests from './Contests';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash, key]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  const nav = [
    ['/', 'Home'], ['/modern-india/', 'Modern India'], ['/myth/', 'Myth'],
    ['/challenge/', 'Challenge'], ['/upcoming/', 'Upcoming'], ['/about/', 'About'],
  ] as const;
  return (
    <div className="min-h-screen">
      <ScrollManager />
      <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link to="/" className="flex items-center gap-2.5 font-sans text-lg font-bold tracking-[0.14em] text-ink no-underline"><img src="/logo.png" alt="" width="36" height="36" className="h-9 w-9 rounded-[9px]" />CHARACTER LAB</Link>
          <nav className="flex flex-wrap gap-4 font-sans text-sm">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'font-bold text-redink no-underline' : 'text-ink no-underline hover:text-redink'}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      {children}
      <footer className="mt-16 border-t border-line px-5 py-8 text-center text-stone">
        <p>Character Lab · Stories after the famous moment · Built for Hemanth to own</p>
        <p className="mt-1 font-sans text-sm">AI-assisted design studies · Sources cited · Metaphor labelled as metaphor</p>
      </footer>
    </div>
  );
}

function FigureCard({ figure }: { figure: Figure }) {
  const href = figure.series === 'myth' ? `/myth/${figure.slug}/` : `/modern-india/${figure.slug}/`;
  const badge = figure.status === 'live' ? 'Live' : figure.status === 'proposed' ? 'Proposed' : 'Full story';
  return (
    <article className="card flex flex-col">
      <p className="kicker">{figure.number} · {badge} · {figure.era}</p>
      <h3 className="mt-1 text-3xl font-bold">{figure.name}</h3>
      <p className="italic text-stone">{figure.subtitle}</p>
      <p className="mt-3 flex-1 leading-relaxed">{figure.hook}</p>
      <p className="mt-3 font-sans text-sm text-stone">Motif: {figure.motif}</p>
      {figure.series === 'myth' ? (
        <a href={href} className="mt-4 font-bold">Open full story →</a>
      ) : (
        <Link to={href} className="mt-4 font-bold">Open figure page →</Link>
      )}
    </article>
  );
}

function Archive({ title, intro, figures }: { title: string; intro: string; figures: Figure[] }) {
  const [query, setQuery] = useState('');
  const [motif, setMotif] = useState('all');
  const [era, setEra] = useState('all');
  const motifs = useMemo(() => [...new Set(figures.map((f) => f.motif))].sort(), [figures]);
  const eras = useMemo(() => [...new Set(figures.map((f) => f.era))].sort(), [figures]);
  const shown = figures.filter((f) => {
    const hay = `${f.name} ${f.subtitle} ${f.motif} ${f.object} ${f.hook} ${f.era}`.toLowerCase();
    return hay.includes(query.toLowerCase()) && (motif === 'all' || f.motif === motif) && (era === 'all' || f.era === era);
  });
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <p className="kicker">Character Lab archive</p>
      <h1 className="mt-2 text-5xl font-bold md:text-6xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-xl leading-relaxed">{intro}</p>
      <section aria-label="Search and filter figures" className="mt-8 grid gap-3 md:grid-cols-3">
        <label className="font-sans text-sm font-bold">Search
          <input className="input mt-1" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, motif, object…" />
        </label>
        <label className="font-sans text-sm font-bold">Motif
          <select className="input mt-1" value={motif} onChange={(e) => setMotif(e.target.value)}>
            <option value="all">All motifs</option>
            {motifs.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </label>
        <label className="font-sans text-sm font-bold">Era
          <select className="input mt-1" value={era} onChange={(e) => setEra(e.target.value)}>
            <option value="all">All eras</option>
            {eras.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </label>
      </section>
      <p className="mt-4 font-sans text-sm text-stone" role="status">{shown.length} of {figures.length} figures</p>
      {shown.length === 0 ? (
        <p className="card mt-6 text-lg">No figure matches that search yet. Clear a filter and try a motif — slate, press, banyan, countdown.</p>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((f) => <FigureCard key={f.slug} figure={f} />)}
        </div>
      )}
    </main>
  );
}

const rosterAlt: Record<string, string> = {
  prahlada: 'Prahlada character study, boy-king after Narasimha, ember and gold miniature style',
  ashwatthama: 'Ashwatthama character study, commander with forehead gem after Kurukshetra',
  parashurama: 'Parashurama character study, axe at rest after the axe',
  hanuman: 'Hanuman character study with banner, after Rama',
  mahabali: 'Mahabali character study, golden exile king after Vamana',
  markandeya: 'Markandeya character study, boy facing death',
  jambavan: 'Jambavan character study, ancient bear witness on the shore',
  nachiketa: 'Nachiketa character study at Death’s door',
  parikshit: 'Parikshit character study listening on the Ganga bank',
  ramanujan: 'Ramanujan character design sheet: schoolboy, port clerk with slate, Cambridge fellow',
};

function Home() {
  const motifChips = ['the gem', 'the axe', 'seven-day countdown', 'exile king', 'the slate', 'stone observatory', 'plant pulse', 'scattered light', 'photons in chorus', 'the rocket'];
  const method = [
    ['1 · Story after the climax', 'Not the famous scene alone — what the person, work or myth became afterwards. That is where character lives.'],
    ['2 · Silhouette & motif', 'One readable shape, one repeating motif. If it does not read at thumbnail size, it is not a design yet.'],
    ['3 · Palette & props', 'Colour and objects carry biography. No generic scientist dressing, no random equations as decoration.'],
    ['4 · Challenge & critique', 'Romi draws first and publishes the flaws. Fellow artists — beat the outcome, do not copy it.'],
  ] as const;
  const nextInLab = modernFigures.filter((f) => f.status === 'proposed');
  return (
    <main className="mx-auto max-w-6xl px-5 py-8">
      {/* Hero: art first, lab-wide roster wall (artist portfolio research: work large in first screen) */}
      <section className="overflow-hidden rounded-3xl bg-slateblack text-paper">
        <div className="grid gap-0 lg:grid-cols-5">
          <div className="p-7 md:p-10 lg:col-span-2">
            <p className="kicker !text-marigold">Character Lab · For illustrators, concept &amp; game artists</p>
            <h1 className="mt-4 text-5xl font-bold leading-[0.95] md:text-6xl">Stories after the famous moment.</h1>
            <p className="mt-5 text-xl leading-relaxed">
              Indian myth and modern science figures, redesigned as drawable characters — silhouette, motif, palette,
              props, ability kit, set piece. Then we draw them, flaws and all.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="btn btn-alt" to="/challenge/">Draw this week</Link>
              <a className="btn !bg-paper !text-ink" href="#roster">Browse roster</a>
            </div>
            <ul aria-label="Motifs in the lab" className="mt-7 flex flex-wrap gap-2">
              {motifChips.map((m) => (
                <li key={m} className="rounded-full border border-paper/40 px-3 py-1 font-sans text-sm">{m}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-1 bg-slateblack p-1 sm:grid-cols-5 lg:col-span-3" aria-label="Character roster wall">
            {[...mythFigures, modernFigures[0]].map((f, i) => (
              <a
                key={f.slug}
                href={f.series === 'myth' ? `/myth/${f.slug}/` : `/modern-india/${f.slug}/`}
                className="group relative block overflow-hidden rounded-xl focus:outline-none focus:ring-4 focus:ring-marigold"
              >
                <img
                  src={`/images/roster/${f.slug}.webp`}
                  alt={rosterAlt[f.slug]}
                  width={400}
                  height={500}
                  loading={i < 5 ? 'eager' : 'lazy'}
                  className="aspect-[4/5] h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2 pb-2 pt-8 font-sans text-xs font-bold uppercase tracking-wider text-paper">
                  {f.name}
                  <span className="block text-[10px] font-normal normal-case tracking-normal text-paper/80">{f.motif}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-0" aria-hidden="true">
          <div className="h-3 bg-redink" /><div className="h-3 bg-marigold" /><div className="h-3 bg-harbour" /><div className="h-3 bg-paper" />
        </div>
      </section>

      {/* Method */}
      <section className="mt-12">
        <p className="kicker">The method</p>
        <h2 className="mt-1 text-4xl font-bold">How a figure becomes a character</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {method.map(([title, body]) => (
            <article key={title} className="card"><h3 className="text-2xl font-bold">{title}</h3><p className="mt-2 leading-relaxed">{body}</p></article>
          ))}
        </div>
      </section>

      {/* Phases */}
      <section className="mt-12">
        <p className="kicker">Phases</p>
        <h2 className="mt-1 text-4xl font-bold">One lab, three phases</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <article className="card">
            <p className="kicker">Phase 1 · Complete</p>
            <h3 className="mt-1 text-3xl font-bold">Myth</h3>
            <p className="mt-2 leading-relaxed">Nine figures after the climax, full story pages preserved on this site.</p>
            <Link to="/myth/" className="mt-3 inline-block font-bold">Enter the roster →</Link>
          </article>
          <article className="card !border-redink">
            <p className="kicker">Phase 2 · Current</p>
            <h3 className="mt-1 text-3xl font-bold">Modern India: Science &amp; Research</h3>
            <p className="mt-2 leading-relaxed">Mathematicians, astronomers, chemists, physicists, biochemists and institution-builders — slate to sounding rocket.</p>
            <Link to="/modern-india/" className="mt-3 inline-block font-bold">See the current phase →</Link>
          </article>
          <article className="card opacity-90">
            <p className="kicker">Phase 3 · Next</p>
            <h3 className="mt-1 text-3xl font-bold">Indian Film</h3>
            <p className="mt-2 leading-relaxed">The next phase after Science &amp; Research. Roster not announced yet — storyboard thinking welcome.</p>
            <Link to="/upcoming/" className="mt-3 inline-block font-bold">Vote on what is current →</Link>
          </article>
        </div>
      </section>

      {/* Myth roster / select screen */}
      <section id="roster" className="mt-12 scroll-mt-0">
        <p className="kicker">Phase 1 · Select your character</p>
        <h2 className="mt-1 text-4xl font-bold">The Myth roster</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mythFigures.map((f) => (
            <a key={f.slug} href={`/myth/${f.slug}/`} className="group block overflow-hidden rounded-2xl border border-line bg-cream text-ink no-underline shadow-sm transition hover:-translate-y-1 hover:border-redink hover:shadow-md focus:outline-none focus:ring-4 focus:ring-marigold">
              <img src={`/images/roster/${f.slug}.webp`} alt={rosterAlt[f.slug]} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
              <span className="block p-5">
                <span className="kicker">{f.number} · {f.era}</span>
                <span className="mt-1 block text-3xl font-bold">{f.name}</span>
                <span className="block italic text-stone">{f.subtitle}</span>
                <span className="mt-2 block leading-relaxed">{f.hook}</span>
                <span className="mt-3 inline-block rounded-full bg-ink px-3 py-1 font-sans text-xs font-bold uppercase tracking-widest text-paper">{f.motif}</span>
                <span className="mt-3 block font-sans text-sm font-bold text-redink">Open full story →</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Process strip: thumbnail to final sheet, critique left in */}
      <section className="mt-12">
        <p className="kicker">Process, not just finals</p>
        <h2 className="mt-1 text-4xl font-bold">Thumbnail → silhouette → callouts → sheet</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed">
          How the current figure was worked: three thumbnails, one posture held across three weathers, palette and
          prop callouts, then a six-panel page. Honest critique stays on the page — the forearm reads as a sleeve,
          the notebook numbers are decoration. That is the sparring material.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['1 · Thumbnail', '/images/ramanujan/challenge-1.webp', 'Three Ramanujan thumbnails: veranda, harbour elbow, notebook relay'],
            ['2 · Silhouette & posture', '/images/ramanujan/challenge-2.webp', 'Same seated posture as schoolboy, port clerk and Cambridge fellow'],
            ['3 · Palette & callouts', '/images/ramanujan/character-design.webp', 'Character sheet with props, silhouette and palette callouts'],
            ['4 · Final page', '/images/ramanujan/challenge-3.webp', 'Six-panel Destinations Without Roads page ending on a school desk'],
          ].map(([label, src, alt]) => (
            <figure key={label} className="overflow-hidden rounded-2xl border border-line bg-cream">
              <img src={src} alt={alt} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="p-4 font-sans text-sm font-bold uppercase tracking-widest">{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Latest + challenge sparring */}
      <section className="mt-12 grid gap-5 lg:grid-cols-5">
        <article className="card lg:col-span-2">
          <p className="kicker">Latest figure · Science &amp; Research 01</p>
          <h2 className="mt-1 text-4xl font-bold">Ramanujan, after the slate</h2>
          <img src="/images/ramanujan/character-design.webp" alt="Ramanujan character design sheet: schoolboy, Madras port clerk seated with slate and wiping forearm, Cambridge fellow with notebook" className="mt-4 w-full rounded-2xl border border-line" loading="lazy" />
          <p className="mt-3 leading-relaxed">Seated triangle, slate rectangle, chalk-blackened elbow. One card in a growing roster — the current worked example of the method.</p>
          <Link to="/modern-india/ramanujan/" className="mt-3 inline-block font-bold">Open the figure page →</Link>
        </article>
        <article className="rounded-3xl bg-slateblack p-7 text-paper lg:col-span-3">
          <p className="kicker !text-marigold">Draw this week · Open sparring</p>
          <h2 className="mt-1 text-4xl font-bold">Thumbnail the elbow. Beat it, don’t copy it.</h2>
          <img src="/images/ramanujan/challenge-1.webp" alt="Romi’s Challenge 1 outcome: three Ramanujan thumbnails — veranda timetable, harbour scraps with wiping forearm, notebook relay" className="mt-4 w-full rounded-2xl border border-paper/30" loading="lazy" />
          <p className="mt-4 leading-relaxed">
            Romi’s outcome, flaw included: the centre thumbnail reads instantly, but the forearm is so black it almost
            reads as a sleeve — chalk should sit on skin, not replace it. Challenge 2 posts{' '}
            <strong>Tuesday, December 29, 2026</strong>; Challenge 3 on <strong>Saturday, January 2, 2027</strong>.
          </p>
          <p className="mt-3 leading-relaxed">
            Fellow artists: take the same 20-minute thumbnail challenge. Hemanth’s outcome slot is held open beside
            Romi’s attempts — process and critique are part of the craft here, and these are AI-assisted studies,
            labelled as such.
          </p>
          <Link className="btn btn-alt mt-5" to="/challenge/">See outcomes &amp; critique</Link>
        </article>
      </section>

      {/* Next in the lab */}
      <section className="mt-12">
        <p className="kicker">Next in the lab · Science &amp; Research</p>
        <h2 className="mt-1 text-4xl font-bold">Coming to the roster</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nextInLab.map((f) => (
            <Link key={f.slug} to={`/modern-india/${f.slug}/`} className="card block text-ink no-underline transition hover:-translate-y-0.5 hover:border-redink">
              <p className="kicker">{f.number} · {f.era.split('·')[1]?.trim()}</p>
              <h3 className="mt-1 text-2xl font-bold">{f.name}</h3>
              <span className="mt-2 inline-block rounded-full bg-paper px-3 py-1 font-sans text-xs font-bold uppercase tracking-widest text-redink">{f.motif}</span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-lg">Which one should be drawn first? <Link to="/upcoming/" className="font-bold">Pick or suggest a swap →</Link></p>
      </section>

      {/* About strip */}
      <section className="card mt-12">
        <p className="kicker">About the artist</p>
        <h2 className="mt-1 text-4xl font-bold">Built for Hemanth, to be owned by Hemanth.</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed">
          Hemanth is an illustrator and game artist in LA — concept art first, with a personal store and a board game
          in progress. Character Lab is his public portfolio-in-the-making and a sparring ground for fellow artists:
          myth, science and, next, Indian film, redesigned one character at a time.
        </p>
        <Link to="/about/" className="mt-3 inline-block font-bold">More about the lab →</Link>
      </section>
    </main>
  );
}

function ModernFigurePage() {
  const { slug } = useParams();
  if (slug === 'ramanujan') return <Ramanujan />;
  const figure = modernFigures.find((f) => f.slug === slug);
  if (!figure) return <NotFound />;
  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <p className="kicker">Modern India · {figure.number} · Proposed</p>
      <h1 className="mt-2 text-5xl font-bold md:text-6xl">{figure.name}</h1>
      <p className="mt-2 text-2xl italic text-stone">{figure.subtitle} · {figure.era}</p>
      <p className="mt-6 text-2xl leading-relaxed">{figure.hook}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <article className="card"><h2 className="text-3xl font-bold">The person</h2><p className="mt-3 leading-relaxed">{figure.summary}</p></article>
        <article className="card"><h2 className="text-3xl font-bold">Design angle</h2><p className="mt-3 leading-relaxed">{figure.designAngle}</p><p className="mt-3"><strong>Signature object:</strong> {figure.object}</p></article>
        <article className="card"><h2 className="text-3xl font-bold">The after story</h2><p className="mt-3 leading-relaxed">{figure.afterStory}</p></article>
        <article className="card"><h2 className="text-3xl font-bold">First draw prompt</h2><p className="mt-3 leading-relaxed">{figure.drawPrompt}</p></article>
      </div>
      <h2 className="mt-10 text-3xl font-bold">Starting palette</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {figure.palette.map((c) => <span key={c} className="rounded-full border border-line bg-cream px-4 py-2 font-sans text-sm font-bold">{c}</span>)}
      </div>
      <p className="mt-8 text-lg">This figure is on the proposed roster. Want it sooner, later, or swapped? <Link to="/upcoming/">Tell us on the upcoming page</Link>.</p>
      <p className="mt-6"><Link to="/modern-india/">← Modern India archive</Link></p>
    </main>
  );
}

function Challenge() {
  const outcomes = [
    ['Challenge 1 · Thumbnail the elbow', 'Posted Dec 25, 2026', '/images/ramanujan/challenge-1.webp', 'Centre thumbnail reads best. Flaw: forearm so black it almost reads as a sleeve.'],
    ['Challenge 2 · Three weathers, one posture', 'Posting Tue Dec 29, 2026', '/images/ramanujan/challenge-2.webp', 'Strongest of the three: posture and identity hold while light, clothes and architecture change.'],
    ['Challenge 3 · Destinations Without Roads', 'Posting Sat Jan 2, 2027', '/images/ramanujan/challenge-3.webp', 'Ends on a school desk, not a statue. Flaw: notebook numbers are decorative rather than meaningful.'],
  ] as const;
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <p className="kicker">Draw This Week · Ramanujan</p>
      <h1 className="mt-2 text-5xl font-bold md:text-6xl">Beat Romi’s outcomes.</h1>
      <p className="mt-4 max-w-3xl text-xl leading-relaxed">
        Three challenges, three Romi attempts with flaws left visible. Hemanth’s outcome slot stays open until his
        version lands — the point is a sparring match, not homework.
      </p>
      <div className="mt-8 space-y-6">
        {outcomes.map(([title, date, src, critique]) => (
          <article key={title} className="card">
            <p className="kicker">{date}</p>
            <h2 className="mt-1 text-3xl font-bold">{title}</h2>
            <img src={src} alt={title} className="mt-4 w-full rounded-2xl border border-line" loading="lazy" />
            <p className="mt-4 text-lg leading-relaxed">{critique}</p>
          </article>
        ))}
        <article className="rounded-3xl border-2 border-dashed border-redink bg-cream p-8 text-center">
          <p className="kicker">Hemanth’s outcome</p>
          <h2 className="mt-2 text-4xl font-bold">This space is yours.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed">
            Pick the thumbnail you would keep, redraw the forearm so chalk sits on skin, or choose the panel you would
            redo first. Send the outcome back and it will be published here beside Romi’s attempts.
          </p>
          <Link className="btn btn-alt mt-5" to="/modern-india/ramanujan/">Read the full Ramanujan brief</Link>
        </article>
      </div>
    </main>
  );
}

function Upcoming() {
  const proposed = modernFigures.filter((f) => f.status === 'proposed');
  const sent = new URLSearchParams(window.location.search).get('sent') === '1';
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <p className="kicker">Modern India: Science &amp; Research · Roster</p>
      <h1 className="mt-2 text-5xl font-bold md:text-6xl">Upcoming figures</h1>
      {sent && (
        <p role="status" className="mt-6 rounded-2xl border border-line bg-cream px-5 py-4 text-lg font-bold">
          Pick sent — thank you. It is in the lab notebook now.
        </p>
      )}
      <p className="mt-4 max-w-3xl text-xl leading-relaxed">
        Current phase: Modern India — Science & Research. Ramanujan is live; these seven are proposed next, each with one unforgettable object and one visual system. Indian Film is the next phase after this one. Hemanth gets a say: favourite first, swaps welcome.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {proposed.map((f) => <FigureCard key={f.slug} figure={f} />)}
      </div>
      <section className="card mt-10">
        <h2 className="text-3xl font-bold">Alternates</h2>
        <p className="mt-3 text-lg">{alternates.join(' · ')}</p>
      </section>
      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold">Pick, swap, argue</h2>
          <p className="mt-3 text-lg leading-relaxed">
            Which figure excites you most? Would you swap anyone out for an alternate? No account, no private data
            required — just the pick.
          </p>
        </div>
        <form
          name="character-lab-pick"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          action="/upcoming/sent/"
          className="card space-y-4"
        >
          <input type="hidden" name="form-name" value="character-lab-pick" />
          <p className="hidden"><label>Do not fill this out: <input name="bot-field" /></label></p>
          <label className="block font-sans text-sm font-bold">Favourite figure
            <select name="favourite-figure" className="input mt-1" required defaultValue="">
              <option value="" disabled>Choose one</option>
              {proposed.map((f) => <option key={f.slug} value={f.name}>{f.number} · {f.name}</option>)}
              {alternates.map((name) => <option key={name} value={name}>Alternate · {name}</option>)}
            </select>
          </label>
          <label className="block font-sans text-sm font-bold">Swap suggestion <span className="font-normal text-stone">(optional)</span>
            <input name="swap-suggestion" className="input mt-1" placeholder="Swap X for Y because…" />
          </label>
          <label className="block font-sans text-sm font-bold">Message <span className="font-normal text-stone">(optional)</span>
            <textarea name="message" className="input mt-1" rows={4} placeholder="What would you draw first?" />
          </label>
          <button type="submit" className="btn btn-alt">Send pick</button>
        </form>
      </section>
    </main>
  );
}

function PickSent() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-16 text-center">
      <p className="kicker">Character Lab · Pick received</p>
      <h1 className="mt-2 text-5xl font-bold md:text-6xl">Pick sent — thank you.</h1>
      <p className="mx-auto mt-5 max-w-2xl text-xl leading-relaxed">It is in the lab notebook now. Hemanth gets a say, and now so did you.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link className="btn btn-alt" to="/upcoming/">Back to upcoming figures</Link>
        <Link className="btn" to="/challenge/">Draw this week</Link>
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10">
      <p className="kicker">About Character Lab</p>
      <h1 className="mt-2 text-5xl font-bold md:text-6xl">A portfolio that grows one figure at a time.</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed">
        <p>
          Character Lab began as a weekly series for <strong>Hemanth</strong>, an illustrator and game artist: take a
          figure after the famous moment, find the object and visual system that make them drawable, and end with a
          challenge. The Myth series completed nine figures. The current phase, Modern India: Science &amp; Research, continues with real researchers and institution-builders; Indian Film is the next phase.
        </p>
        <p>
          This site is a <strong>public portfolio built for Hemanth to own later</strong>. It is designed so the repo,
          domain and archive can transfer to him as his store, board game and concept-art work grow around it.
        </p>
        <h2 className="pt-4 text-4xl font-bold">How the work is made</h2>
        <p>
          Stories are researched and transformed into design briefs. Character designs and challenge outcomes on this
          site are <strong>AI-assisted studies</strong>, labelled as interpretations — never presented as historical
          photographs or as Hemanth’s own artwork. Hemanth’s outcomes, when published, will be credited as his.
        </p>
        <h2 className="pt-4 text-4xl font-bold">Guardrails</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Sources are credited on figure pages; contested claims are flagged, not smoothed over.</li>
          <li>Ability kits and game mechanics are metaphor, explicitly labelled — not biography.</li>
          <li>Real people are not turned into superheroes, and poverty, illness or faith are never decoration.</li>
          <li>Myth variants are named honestly: canonical, folk and living tradition are different things.</li>
        </ul>
        <h2 className="pt-4 text-4xl font-bold">Start here</h2>
        <p>
          <Link to="/modern-india/ramanujan/">Ramanujan, after the slate</Link> is the latest figure.{' '}
          <Link to="/myth/">The Myth archive</Link> holds the complete first series.{' '}
          <Link to="/challenge/">The current challenge</Link> is open.
        </p>
      </div>
    </main>
  );
}

function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-16 text-center">
      <p className="kicker">Not in the lab</p>
      <h1 className="mt-2 text-5xl font-bold">That figure has not been drawn yet.</h1>
      <p className="mt-4 text-lg">Try the archives, or suggest the figure on the upcoming page.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link className="btn btn-alt" to="/modern-india/">Modern India</Link>
        <Link className="btn" to="/myth/">Myth archive</Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modern-india/" element={<Archive title="Modern India: Science & Research" intro="Current phase: Science & Research — mathematicians, astronomers, chemists, physicists, biochemists and institution-builders, each with one unforgettable object and one visual system. Indian Film is the next phase." figures={modernFigures} />} />
        <Route path="/modern-india/:slug/" element={<ModernFigurePage />} />
        <Route path="/myth/" element={<Archive title="Myth archive" intro="Nine figures after the climax. Every card opens the full preserved story page on this site." figures={mythFigures} />} />
        <Route path="/challenge/" element={<Challenge />} />
        <Route path="/upcoming/" element={<Upcoming />} />
        <Route path="/upcoming/sent/" element={<PickSent />} />
        <Route path="/about/" element={<About />} />
        {/* Private/unlisted: no nav or footer link anywhere — direct link only. */}
        <Route path="/jobs/" element={<Jobs />} />
        <Route path="/contests/" element={<Contests />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
