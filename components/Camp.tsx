import Section from './Section'

const activities = [
  ['Foundational workshops', 'Introduction to computational biology, DNA basics, and bioinformatics tools tailored for school and college students.'],
  ['Intern-led sessions', 'GSA interns mentor younger participants, sharing their research experience.'],
  ['Hands-on activities', 'Interactive exercises with real data, sequence analysis, and visual biology.'],
  ['A first look at research', 'Introducing computational biology and research careers to the next generation of Bangladeshi scientists.'],
]

export default function Camp() {
  return (
    <Section id="camp" title="A bioinformatics camp for school and college students">
      <div className="max-w-prose space-y-5 text-lg leading-relaxed">
        <p>
          Beyond training university students, the GSA internship team organizes a dedicated
          Bioinformatics Camp for school and college students, designed to build foundational
          awareness of computational biology among younger learners.
        </p>
        <p className="text-muted">
          Interns support the camp through mentoring, instruction, and event coordination, turning
          their own learning into a chance to give back.
        </p>
      </div>

      <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
        {activities.map(([term, desc]) => (
          <div key={term} className="border-t border-line py-5">
            <dt className="text-lg font-semibold">{term}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted">{desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
