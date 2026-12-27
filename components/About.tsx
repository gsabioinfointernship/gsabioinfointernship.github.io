import Section from './Section'

const details = [
  ['Format', 'Hybrid: online and in person'],
  ['Duration', '6 months'],
  ['In-person sessions', 'Every Friday and Saturday'],
  ['Campus', 'cBLAST, University of Dhaka'],
  ['Language', 'English and Bangla'],
  ['Cost', 'Free to apply'],
]

export default function About() {
  return (
    <Section id="about" title="Why this program exists">
      <div className="max-w-prose space-y-5 text-lg leading-relaxed">
        <p>
          The GSA Bioinformatics Internship bridges the gap between theoretical education and
          real-world research in life sciences. DeepBio and CHIRAL Bangladesh developed the program
          and provide the hands-on training. GNOBB and ASI School of Life fund it, and cBLAST at the
          University of Dhaka provides the campus where interns work.
        </p>
        <p className="text-muted">
          Interns learn through structured instruction, mentored projects and collaborative research,
          guided by researchers and educators from labs across Bangladesh. They are connected to
          GNOBB&rsquo;s global network of Bangladeshi biotechnologists, and each one finishes with an
          independent, publication-quality analysis.
        </p>
      </div>

      <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
        {details.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-6 border-t border-line py-3.5">
            <dt className="text-muted">{term}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
