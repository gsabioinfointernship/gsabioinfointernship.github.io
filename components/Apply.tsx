import Section from './Section'

const eligibility = [
  ['Life science student', 'Undergraduate or graduate student in biology, biochemistry, bioinformatics or a related field, at any institution in Bangladesh.'],
  ['In Dhaka every weekend', 'You must attend in-person sessions every Friday and Saturday in Dhaka.'],
  ['Serious about research', 'Strong motivation for computational biology and data-driven research.'],
  ['Team player', 'Team-oriented, dedicated, and a problem solver.'],
  ['Coding basics', 'Basic familiarity with Bash, R or Python, or the will to learn them.'],
  ['Your own laptop', 'Required for the online and remote parts of the program.'],
  ['15–20 hours a week', 'For lab or computational work. Evenings and weekends preferred; flexible during exams.'],
  ['The full six months', 'You must complete the whole 6-month hybrid program.'],
  ['Weekly reporting', 'You present your research progress and take part in weekly meetings.'],
  ['No other commitments', 'You must not be engaged with any other organization during the internship. Academic thesis work is the only exception.'],
]

// Static text: update or remove once the window has passed
export const APPLY_URL ='https://forms.gle/vhzakSicrt7hLEdq9'
const dates = [
  ['Applications open', '31 December 2026'],
  ['Applications close', '10 January 2027'],
  ['Program starts', '15 January 2027'],
]

const steps = [
  ['Online application', 'Submit through a Google Form.'],
  ['Shortlist', 'CV and motivation are reviewed.'],
  ['Interview', 'A short online interview.'],
  ['Offer letter', 'Only 5 interns are selected.'],
]

export default function Apply() {
  return (
    <Section id="apply" title="Admissions">
      <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
        <h3 className="font-display text-2xl font-semibold">Cohort 03 applications</h3>
        <dl className="mt-5 grid gap-x-8 sm:grid-cols-3">
          {dates.map(([term, date]) => (
            <div key={term} className="border-t-2 border-leaf py-3">
              <dt className="text-muted">{term}</dt>
              <dd className="mt-0.5 text-lg font-semibold">{date}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-prose font-semibold leading-relaxed">
          Highly competitive and selective: only 5 interns are selected per cohort. Cohort 01
          received 150+ applications and Cohort 02 received 165+.
        </p>
        <p className="mt-3 max-w-prose leading-relaxed text-muted">
          Applying is free and done through a Google Form. Read who can apply below before you start.
        </p>
        <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="btn-solid mt-5">
          Apply for cohort 03
        </a>
      </div>

      <h3 className="mt-12 font-display text-xl font-semibold">Who can apply</h3>
      <p className="mt-2 max-w-prose leading-relaxed text-muted">
        All ten are required. Check each one before you apply.
      </p>
      <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
        {eligibility.map(([label, desc]) => (
          <li key={label} className="border-t border-line py-4">
            <p className="text-lg font-semibold">{label}</p>
            <p className="mt-1 leading-relaxed text-muted">{desc}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 font-display text-xl font-semibold">How selection works</h3>
      <ol className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([label, desc], i) => (
          <li key={label} className="border-t-2 border-leaf py-4">
            <p className="font-mono text-sm font-medium text-leaf">Step {i + 1}</p>
            <p className="mt-1 text-lg font-semibold">{label}</p>
            <p className="mt-1 text-muted">{desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
