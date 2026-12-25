import { Link } from 'react-router-dom';

const acts = [
  {
    title: 'Act I · The veranda', heading: 'The boy who made the timetable',
    body: [
      'Srinivasa Ramanujan was born on 22 December 1887 in Erode and raised in Kumbakonam, a temple town in the Tanjore district. His father clerked in a cloth merchant’s shop; money was thin.',
      'Neighbours remembered him cross-legged on the raised veranda, schoolmates crowding round with problems. At school, senior mathematics teacher Ganapathy Subbier repeatedly handed this pupil the job of fitting roughly 1,500 pupils and thirty-odd teachers into a weekly timetable without clashes.',
      'At twelve he asked what zero divided by zero means. At thirteen he worked through a borrowed trigonometry book. At fifteen he found George Carr’s dry catalogue of thousands of formulas and set out to prove them himself.',
    ],
    draw: 'A triangular seated silhouette inside a rectangular timetable grid. Veranda pillars become columns; classmates are moving noise at the edges; he is the still point where the grid resolves.',
  },
  {
    title: 'Act II · The wrong failure', heading: 'He did not fail mathematics',
    body: [
      'Ramanujan won a scholarship to Government College, Kumbakonam, then lost it. The course demanded English, Sanskrit, physiology and Greek and Roman history alongside mathematics. He later failed the university examination at Pachaiyappa’s College in Madras, ending his formal education.',
      'Years later, S. R. Ranganathan accidentally found his old marks while studying examination records. Mathematics was very high. The other subjects had brought him down.',
      'The popular opposite story — that Ramanujan failed mathematics — did real harm. A gifted student, T. Vijayaraghavan, imitated the myth, neglected his coursework and failed.',
    ],
    draw: 'Two report cards. One is the myth, stamped in large type. Under it, the real marks show through. The conflict is not talent versus effort; it is a person versus a sorting machine.',
  },
  {
    title: 'Act III · Clerk, patron, Cambridge', heading: 'Twenty-five rupees a month',
    body: [
      'Patrons recognised the notebook before institutions recognised the man. One refused him a clerk’s job because it might kill the mathematics; another paid an allowance, which Ramanujan eventually stopped taking because living on a gift humiliated him.',
      'In February 1912 he became a clerk at the Madras Port Trust for 25 rupees a month. He collected unused packing paper near the harbour and wrote in red ink across already-used pages. A research scholarship of 75 rupees a month followed in 1913.',
      'He sailed for England in March 1914. By 1916 he had a research degree; in 1918, at thirty, he became a Fellow of the Royal Society and the first Indian Fellow of Trinity College, Cambridge. Illness shadowed most of the English years. He returned to India in 1919 and died on 26 April 1920, aged thirty-two.',
    ],
    draw: 'The same seated figure in three weathers: veranda heat, harbour paper scraps, Cambridge stone and winter. Keep the posture; let the world change around it.',
  },
  {
    title: 'Act IV · After Ramanujan', heading: 'The notebooks keep working',
    body: [
      'He published 37 papers, but the notebooks held thousands more results. Because the working had been done on slate — and because ideas may have arrived faster than he could transcribe steps — later mathematicians inherited answers whose routes had to be rebuilt.',
      'Ranganathan recovered the first notebook from Hardy in Oxford in 1925. Copies travelled, publication stalled, a photographic edition finally appeared in 1957, Bruce Berndt spent decades proving entries, and in 1976 George Andrews found the “lost notebook” from Ramanujan’s final year.',
      'That is the true “after” story: not a statue, but a relay. Readers he never met carried the work into pi computation, black-hole counting, signal processing and network design.',
    ],
    draw: 'One notebook page at the centre. Hands from different decades reach in, each pulling out a different road: a circle, a network, a waveform, a black hole.',
  },
];

const maths = [
  ['1 · The pi race', '3.1415926535…', 'An old recipe needed a thousand steps for about three correct digits. Ramanujan’s 1914 recipe produced seven digits in one step and about eight more with each additional step.', 'A tortoise of fractions on one side; on the other, a single chalk stroke opening into a corridor of digits.'],
  ['2 · Splitting sweets', '4 sweets → 5 ways · 100 → 190,569,292 ways', 'Hardy and Ramanujan found a formula that leaps almost exactly to the partition count.', 'Five simple heaps at the bottom multiplying into a city of arrangements above.'],
  ['3 · Every fifth house', '5 · 30 · 135 · 490', 'The numbers of ways to split 4, 9, 14, 19… are each divisible by five. Similar hidden patterns appear for seven and eleven.', 'An endless street where every fifth doorway quietly lights up. Nobody built the pattern into the street; it was there.'],
  ['4 · Numbers made for sharing', '12 · 24 · 60 · 360', 'Highly composite numbers divide evenly in unusually many ways. We still live inside them: twelve hours, twenty-four hours, sixty minutes, 360 degrees.', 'A clock whose hands keep finding clean fractions — halves, thirds, quarters, fifths, sixths — without breaking.'],
  ['5 · The best possible network', 'Sparse, with no easy bottleneck', 'A wild sequence Ramanujan studied later gave its name to Ramanujan graphs, useful in communications and error-correcting codes.', 'Remove one road and the city still breathes. Every route has another route.'],
  ['6 · A beat in the noise', '···●···●···●···', 'His repeating sums can help find hidden repeat lengths inside messy data — not merely which pitches are present, but what returns every three steps, or every seven.', 'A crowd of marks; one rhythm slowly separates from the noise like a drum heard through rain.'],
];

const sheet: Array<[string, string, string]> = [
  ['Archetype', 'The Destination-Seer: a quiet support character who sees where a system ends before anyone can explain the route.', 'It turns “genius” into a playable tension: the answer is present, the proof is missing.'],
  ['Silhouette', 'Seated triangle, slate rectangle, one forearm crossing the body in a wiping arc.', 'Readable at thumbnail size; the elbow becomes part of the pose, not a caption.'],
  ['Signature props', 'Slate, chalk, red ink, used packing paper, timetable grid, frayed notebook.', 'Every prop carries biography. None is generic “scientist” dressing.'],
  ['Motifs', 'Chalk dust, erased roads, partition heaps, clock divisions, network nodes, a waveform emerging from noise.', 'Motifs can repeat across a print series, cards or a board-game board.'],
  ['Cost / weakness', 'Proof gap; institutional mismatch; poverty; illness; a body that cannot keep the pace of the mind.', 'Do not romanticise deprivation. The slate is evidence of constraint, not a cute origin story.'],
  ['Inner life', 'Family tradition credited the goddess Namagiri; Ramanujan also told Hardy religions seemed more or less equally true, and spoke of zero and infinity as a picture of God and creation.', 'Present belief as part of the person, not as a superpower source or a puzzle to debunk.'],
  ['Relationship engine', 'Patrons, Hardy, Ranganathan, later editors and physicists. Each sees a different Ramanujan.', 'The character grows through readers. That gives you scenes, not just a solo portrait.'],
];

const palette: Array<[string, string]> = [
  ['Slate black', '#1d1f22'], ['Chalk', '#f4efe2'], ['Red ink', '#b33a2b'],
  ['Marigold', '#e9a13b'], ['Harbour teal', '#1f6f6b'], ['Cambridge stone', '#8a7d65'],
];

const abilities: Array<[string, string]> = [
  ['Destination Sight', 'Reveal the final state of a puzzle before the path is known. The team gains the answer and inherits the harder problem: prove it.'],
  ['Wipe & Rewrite', 'Erase the board to gain speed. Every reset is powerful, but one erased step may be impossible to recover.'],
  ['Partition', 'Split one resource into many configurations. The number of possible arrangements becomes the weapon — and the burden.'],
  ['Pattern in Noise', 'Find the repeating beat inside a chaotic field: a signal, a route, a weakness that returns on a cycle.'],
  ['Half-Step', 'Act between turns. The move remembers how the material was stretched before, like dough or soft plastic rather than a snapped rubber band.'],
  ['Mock Theta', 'An unfinished form that behaves almost like a known spell. It works, but nobody — including its maker — can yet say exactly what it is.'],
];

const challenges = [
  ['20 minutes', 'Thumbnail the elbow', 'Three tiny compositions only: veranda timetable, harbour scraps, notebook relay. No face detail. If the seated triangle, slate rectangle and wiping arc do not read, simplify until they do.'],
  ['One sitting', 'Three weathers, one posture', 'Draw the same figure as schoolboy, port clerk and Cambridge fellow. Change light, clothing, paper and architecture — not the essential posture. This is a character-consistency exercise.'],
  ['Portfolio piece', 'Destinations Without Roads', 'A six-panel page: slate, elbow, red ink, notebook, six chalk roads, school desk. It can stand alone as a print and also test a visual language for the whole Modern India series.'],
];

const outcomes = [
  ['Challenge 1 · Thumbnail the elbow', '/images/ramanujan/challenge-1.webp', 'What worked: the centre thumbnail reads instantly — triangle, slate, wiping arm. What I would fix: the forearm is so black it almost reads as a sleeve; the chalk should sit on skin, not replace it.'],
  ['Challenge 2 · Three weathers, one posture', '/images/ramanujan/challenge-2.webp', 'What worked: posture and identity hold while light, clothes and architecture change. The harbour behind the Madras panel finally explains the packing paper and red ink.'],
  ['Challenge 3 · Destinations Without Roads', '/images/ramanujan/challenge-3.webp', 'What worked: the story ends on a school desk, not a statue. What I would fix: panel four’s notebook numbers are decorative rather than meaningful — a human illustrator should choose fewer, deliberate marks.'],
];

export default function Ramanujan() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <p className="kicker">Character Lab · Modern India · 01</p>
      <h1 className="mt-3 text-5xl font-bold leading-none md:text-7xl">Ramanujan, after the slate</h1>
      <p className="mt-5 max-w-3xl text-xl leading-relaxed">
        He left destinations without roads. A century later, other people are still building the roads —
        into computers, networks, signals and black holes.
      </p>
      <p className="mt-3 font-sans text-sm uppercase tracking-widest text-stone">1887–1920 · Erode · Kumbakonam · Madras · Cambridge</p>

      <section className="mt-10 rounded-3xl bg-slateblack p-8 text-paper">
        <p className="kicker !text-marigold">Triplicane, Madras · February 1912</p>
        <p className="mt-3 text-3xl leading-snug">“People are calling you a genius.”<br />He showed his elbow.</p>
        <p className="mt-3 text-lg opacity-90">Black and rough from wiping chalk away. Paper cost money he did not have.</p>
      </section>

      <section className="mt-12">
        <p className="kicker">For Hemanth · read this as a design problem</p>
        <h2 className="mt-2 text-4xl font-bold">Do not draw “a genius.” Draw the cost of seeing.</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">
          The famous Ramanujan is usually reduced to a face, a formula and the word <em>genius</em>. That gives an
          illustrator almost nothing to act. The better character is in the objects around him: a slate wiped with an
          arm, packing-paper scraps picked up near a harbour, red ink written over somebody else’s page, a school
          timetable with no clashes, a notebook full of answers and almost no working.
        </p>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed">
          Your visual question is not, “How do I make mathematics look magical?” It is: what does a person look like
          when ideas arrive faster than the world gives him paper, credentials, health or time?
        </p>
        <blockquote className="mt-6 border-l-4 border-redink pl-5 text-2xl italic">
          The slate was erased every few minutes. The notebook kept only where he had arrived.
        </blockquote>
      </section>

      <section className="mt-12">
        <p className="kicker">Character design · first attempt</p>
        <h2 className="mt-2 text-4xl font-bold">Three weathers, one posture</h2>
        <img src="/images/ramanujan/character-design.webp" alt="Ramanujan character design sheet: Kumbakonam schoolboy, Madras port clerk seated with slate and wiping forearm, Cambridge fellow with notebook; props, silhouette and palette below" className="mt-5 w-full rounded-3xl border border-line" />
        <p className="mt-3 text-stone">
          Design language: seated triangle, slate rectangle, wiping forearm. Veranda timetable, harbour paper and red
          ink, Cambridge notebook. An original Character Lab interpretation, not a historical photograph.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-4xl font-bold">The story in four acts</h2>
        <div className="mt-6 space-y-6">
          {acts.map((act) => (
            <article key={act.title} className="card">
              <p className="kicker">{act.title}</p>
              <h3 className="mt-1 text-3xl font-bold">{act.heading}</h3>
              {act.body.map((p) => <p key={p.slice(0, 32)} className="mt-3 leading-relaxed">{p}</p>)}
              <p className="mt-4 rounded-xl bg-paper p-4"><strong className="font-sans text-sm uppercase tracking-widest text-redink">Draw · </strong>{act.draw}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-4xl font-bold">Mathematics you can actually see</h2>
        <p className="mt-3 max-w-3xl text-lg">Pick one of these as the visual system for a piece. Do not decorate a portrait with random equations; let the mathematics decide the composition.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {maths.map(([title, mark, body, image]) => (
            <article key={title} className="card">
              <p className="kicker">{title}</p>
              <p className="mt-2 font-sans text-lg font-bold text-harbour">{mark}</p>
              <p className="mt-2 leading-relaxed">{body}</p>
              <p className="mt-3 text-stone"><strong className="font-sans text-xs uppercase tracking-widest">Image · </strong>{image}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-4xl font-bold">Character sheet</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full bg-cream text-left">
            <thead><tr className="bg-paper font-sans text-xs uppercase tracking-widest"><th className="p-4">Design element</th><th className="p-4">Use this</th><th className="p-4">Why it works</th></tr></thead>
            <tbody>
              {sheet.map(([a, b, c]) => (
                <tr key={a} className="border-t border-line align-top"><td className="p-4 font-bold">{a}</td><td className="p-4">{b}</td><td className="p-4">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="mt-8 text-2xl font-bold">Palette</h3>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {palette.map(([name, hex]) => (
            <div key={name} className="overflow-hidden rounded-xl border border-line bg-cream">
              <div className="h-16" style={{ background: hex }} />
              <p className="p-3 font-sans text-sm font-bold">{name}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-stone">Use marigold sparingly — a doorway, a lamp, a single lit house in the pattern — so it reads as attention, not decoration.</p>
      </section>

      <section className="mt-14">
        <h2 className="text-4xl font-bold">Ability kit <span className="text-xl font-normal text-stone">(metaphor, not biography)</span></h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {abilities.map(([name, body]) => (
            <article key={name} className="card"><h3 className="text-2xl font-bold">{name}</h3><p className="mt-2 leading-relaxed">{body}</p></article>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl bg-slateblack p-8 text-paper">
        <p className="kicker !text-marigold">Signature set piece</p>
        <h2 className="mt-2 text-4xl font-bold">The room where the roads return</h2>
        <p className="mt-4 text-lg leading-relaxed">
          A dark room. At the centre, a slate is wiped clean in one forearm sweep. Instead of disappearing, the chalk
          dust rises and separates into six roads: a circle of pi digits, five heaps multiplying, every fifth doorway
          lighting, a clock finding clean fractions, a network repairing itself, and a waveform finding its beat.
        </p>
        <p className="mt-3 text-lg leading-relaxed">At the far end is not a throne. It is a school desk with a book on it.</p>
        <p className="mt-3 leading-relaxed opacity-90">
          That ending comes from January 1919. Weak in a Putney nursing home, Ramanujan answered an offer of £250 a
          year by asking that money beyond his needs support his parents and then be used to reduce school fees for
          poor boys and orphans and provide books in schools. The man who could not afford paper asked that his surplus
          buy books for children.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-4xl font-bold">Draw this week</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {challenges.map(([time, title, body]) => (
            <article key={title} className="card"><p className="kicker">{time}</p><h3 className="mt-1 text-2xl font-bold">{title}</h3><p className="mt-2 leading-relaxed">{body}</p></article>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed">
          Where this can go: store print, character sheet, six-panel comic, board-game mechanic (partition), card
          system (highly composite numbers), environments (timetable / harbour / Cambridge). For a board game, the
          strongest mechanic is not “solve equations.” It is <em>destination first, road later</em>: players see the
          final pattern, then spend limited paper, time and proof to build a route other players can verify.
        </p>
      </section>

      <section className="mt-14">
        <p className="kicker">Romi took the challenge</p>
        <h2 className="mt-2 text-4xl font-bold">My outcomes — now beat them</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed">
          I did not set Hemanth homework and walk away. These are my attempts, with the flaws left visible. His job is
          not to copy them; it is to find the better silhouette, the cleaner panel, the more honest detail.
        </p>
        <div className="mt-6 space-y-8">
          {outcomes.map(([title, src, critique]) => (
            <article key={title} className="card">
              <h3 className="text-2xl font-bold">{title}</h3>
              <img src={src} alt={title} className="mt-4 w-full rounded-2xl border border-line" loading="lazy" />
              <p className="mt-4 leading-relaxed">{critique}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-5 md:grid-cols-2">
        <article className="card">
          <h2 className="text-3xl font-bold">Guardrails: keep the record straight</h2>
          <p className="mt-3 leading-relaxed">
            He did not fail mathematics. Hardy’s famous 100-point talent scale reaches us second-hand and should be
            held loosely. The cause of his illness is not settled: tuberculosis was the contemporary treatment, while a
            later medical argument proposed amoebic liver infection.
          </p>
        </article>
        <article className="card">
          <h2 className="text-3xl font-bold">Keep the person human</h2>
          <p className="mt-3 leading-relaxed">
            Do not make poverty picturesque, illness noble, or faith a special effect. His gift did not make the
            constraints good. The drama is what he made despite them — and what later readers made from what he left.
          </p>
        </article>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-cream p-6">
        <h2 className="text-2xl font-bold">Source and transformation note</h2>
        <p className="mt-3 leading-relaxed">
          This Character Lab entry was prepared for Hemanth from R. S. Hariharan’s “Ramanujan’s Slate and Elbow: Why
          the World Is Still Figuring Out His Maths” (<em>Swarajya</em>, 21 December 2026), which draws heavily on
          S. R. Ranganathan’s <em>Ramanujan: The Man and the Mathematician</em> (1967). The story structure, design
          brief, ability kit and drawing exercises are Romi’s transformation for illustration and game-art practice;
          the ability kit is explicitly metaphorical.
        </p>
        <p className="mt-3">
          Original article:{' '}
          <a href="https://swarajyamag.com/ideas/ramanujans-slate-and-elbow-why-the-world-is-still-figuring-out-his-maths" target="_blank" rel="noreferrer">
            swarajyamag.com
          </a>
        </p>
        <p className="mt-3 text-stone">
          Also preserved as exported: <a href="/modern-india/ramanujan-legacy/">Ramanujan legacy page</a>.
        </p>
      </section>

      <p className="mt-10"><Link to="/modern-india/">← Modern India archive</Link> · <Link to="/challenge/">Current challenge</Link> · <Link to="/upcoming/">Upcoming roster</Link></p>
    </main>
  );
}
