import Section from './Section'

const eligibility = [
  'Undergraduate or graduate students in biology, biochemistry, bioinformatics, or related fields',
  'Open to students from any institution in Bangladesh — must be able to attend in-person sessions every Friday and Saturday in Dhaka',
  'Strong motivation to learn computational biology and data-driven research',
  'Highly team-oriented and dedicated, with a problem-solving mindset and passion for data-driven biological research',
  'Basic familiarity with Bash, R, or Python, or willingness to learn',
  'Access to a personal laptop for online and remote components',
  'Can commit 15–20 hours/week to lab or computational work (evenings and weekends preferred; flexible during exams)',
  'Commitment to complete the full 6-month hybrid program',
  'Willingness to present research progress and participate in weekly meetings',
  'Must not be engaged with any other organization during the internship — academic thesis work is the only exception',
]

// Static text: update or remove once the window has passed
const APPLY_URL = 'https://forms.gle/vhzakSicrt7hLEdq9'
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
      <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
        {eligibility.map((item) => (
          <li key={item} className="border-t border-line py-4 leading-relaxed">
            {item}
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
