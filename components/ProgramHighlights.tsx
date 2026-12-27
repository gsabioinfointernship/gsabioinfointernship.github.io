import Section from './Section'

const features = [
  ['Hybrid format', 'Flexible online and in-person sessions designed to maximize learning while accommodating participants from across Bangladesh.'],
  ['Research projects', 'Every intern undertakes an independent research project in computational biology, culminating in publication-ready analyses.'],
  ['Expert mentorship', 'One-on-one guidance from researchers at CHIRAL Bangladesh and DeepBio Limited throughout the entire internship period.'],
  ['Data science skills', 'Hands-on training in R, Python, Linux, and bioinformatics pipelines covering genomics, transcriptomics, and multi-omics.'],
  ['Six months of depth', 'A structured 6-month program providing sufficient depth for meaningful research output and comprehensive skill development.'],
  ['Scientific integrity', 'Training in research ethics, reproducible science, open-source tools, and best practices for computational biology research.'],
]

// weeks drives the width of each segment, so the bar is to scale
const timeline = [
  { label: 'Foundations', from: 1, to: 4, desc: 'Linux, R, Python, bioinformatics basics', tone: 'bg-leaf/25' },
  { label: 'Core training', from: 5, to: 12, desc: 'NGS analysis, genomics, transcriptomics', tone: 'bg-leaf/50' },
  { label: 'Research', from: 13, to: 20, desc: 'Independent project design and execution', tone: 'bg-leaf/75' },
  { label: 'Showcase', from: 21, to: 24, desc: 'Manuscript writing and project presentation', tone: 'bg-leaf' },
]

export default function ProgramHighlights() {
  return (
    <Section
      id="program"
      title="What interns do"
      intro="Structured learning first, then real research, with mentorship from active scientists throughout."
    >
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {features.map(([term, desc]) => (
          <div key={term} className="border-t border-line py-6">
            <dt className="font-display text-xl font-semibold">{term}</dt>
            <dd className="mt-2 leading-relaxed text-muted">{desc}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-14 font-display text-xl font-semibold">The 24 weeks</h3>
      <ol className="mt-5 flex flex-col gap-5 md:flex-row md:gap-1">
        {timeline.map((t) => (
          <li key={t.label} className="md:min-w-0" style={{ flex: `${t.to - t.from + 1} 1 0%` }}>
            <div className={`hidden h-3 rounded-sm md:block ${t.tone}`} />
            <p className="text-sm font-medium text-muted md:mt-3">
              Weeks {t.from}&ndash;{t.to}
            </p>
            <p className="mt-0.5 text-lg font-semibold">{t.label}</p>
            <p className="mt-1 text-muted md:pr-3">{t.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
