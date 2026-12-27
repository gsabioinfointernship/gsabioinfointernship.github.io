import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Onboarding guide',
  alternates: { canonical: '/onboarding/' },
  description: 'Official onboarding guide for GSA Bioinformatics Internship — lab guidelines, good practices, GitHub workflow, and social media policy.',
}

const sections = [
  {
    id: 'lab-guidelines',
    title: 'Lab Guidelines',
    subtitle: 'Expectations, communication & meeting structure',
    blocks: [
      {
        heading: 'Mission & Expectations',
        items: [
          'Dedicate at least 4 hours daily to research and group participation.',
          'Mentors provide feedback, project planning, and career guidance.',
          'Abstract submissions require mentor review one week before deadlines.',
          'Oral presentations must first be presented to the team for feedback.',
          'Authorship follows ICMJE standards. Plagiarism is not tolerated.',
          'Maintain a safe, respectful, and harassment-free environment.',
          'Maintain strict compliance with national and international ethical and copyright standards in all research activities.',
          'Interns must not be engaged with any other organization during the internship — academic thesis work is the only permitted exception.',
        ],
      },
      {
        heading: 'Communication',
        items: [
          'Primary platform: Slack. Join #general, #meeting, and #random channels.',
          'Maintain active GitHub and Slack accounts throughout the internship.',
          'Use official email for all formal work correspondence.',
        ],
      },
      {
        heading: 'Meeting Schedule',
        items: [
          'Weekly scrum kick-off — every Friday at 8:30 AM.',
          'Demo day — every Saturday at 8:30 AM (3-minute accomplishment update).',
          'Research meetings — third Friday of each month (rotating meeting lead).',
          'Weekly group meeting — every Sunday night, 9:00–11:00 PM, via Zoom/Google Meet/Teams (mandatory).',
        ],
      },
    ],
  },
  {
    id: 'good-practices',
    title: 'Good Practices',
    subtitle: 'Reproducibility, code quality & data stewardship',
    blocks: [
      {
        heading: 'Reproducibility',
        items: [
          'All research must be technically reproducible — identical code runs yield consistent results.',
          'Avoid GUI-based tools (e.g., Excel) for data manipulation. Use code-based workflows instead.',
          'Use renv to capture exact R package versions for reproducible environments.',
          'Achieve reproducibility through Makefiles, shell scripts, and peer-reviewed code.',
        ],
      },
      {
        heading: 'Code Quality',
        items: [
          'Languages: Python and R for analysis and visualization.',
          'Use descriptive variable names (e.g., genomeList, not gl).',
          'Write context-rich comments — explain why, not just what.',
          'Make incremental Git commits after each successful analysis step.',
          'All code goes through pull request review before merging.',
        ],
      },
      {
        heading: 'Project Structure',
        items: [
          'README.md — project documentation at the root.',
          'R/ or scripts/ — analysis scripts.',
          'input/ — source datasets (read-only, never modified).',
          'output/ — generated results and figures.',
          'Use RStudio Projects instead of setwd() for portable file paths.',
        ],
      },
      {
        heading: 'Data Governance',
        items: [
          'Keep read-only copies of all source data with secure backups.',
          'Document metadata and experimental design before starting analysis.',
          'Generated data must be uploaded to repositories (GEO, SRA) upon publication.',
          'Statistical analysis must use R, Python, or Jamovi — Excel is not acceptable.',
        ],
      },
    ],
  },
  {
    id: 'github',
    title: 'GitHub Guidelines',
    subtitle: 'Workflow, branching & collaboration',
    blocks: [
      {
        heading: 'Standard Workflow',
        items: [
          'Fork the repository to your personal GitHub account.',
          'Clone your fork locally and create a feature branch.',
          'Commit changes with clear, descriptive commit messages.',
          'Push to your fork and open a Pull Request to the main repository.',
          'Wait for peer review and approval before merging.',
        ],
      },
      {
        heading: 'Key Concepts',
        items: [
          'Fork — your personal copy of a repository.',
          'Clone — download a repository to your local machine.',
          'Commit — a snapshot of your changes.',
          'Push — upload local commits to GitHub.',
          'Pull — download updates from the remote repository.',
          'Branch — an independent line of development.',
          'Pull Request (PR) — a proposal to merge your changes.',
          'Upstream — the original repository; Origin — your fork.',
        ],
      },
      {
        heading: 'Repository Rules',
        items: [
          'All work lives inside the GSA Bioinformatics Internship GitHub organization.',
          'Private repositories require a minimum of two authorized users.',
          'Default license: BSD-2-Clause Plus Patent License.',
          'Publicly available data scripts must be version-controlled.',
        ],
      },
    ],
  },
  {
    id: 'social-media',
    title: 'Social Media Policy',
    subtitle: 'Professional conduct & representation',
    blocks: [
      {
        heading: 'Professional Standards',
        items: [
          'Maintain a professional and respectful tone across all platforms.',
          'Do not share confidential research data, health data, or unreleased findings.',
          'Use official email for all formal work correspondence — not personal inboxes.',
          'Obtain authorization before communicating externally on behalf of GSA.',
          'Do not express personal opinions that could be mistaken for organizational positions.',
        ],
      },
      {
        heading: 'Platforms Covered',
        items: [
          'These guidelines apply to Messenger, WhatsApp, Telegram, and all social media platforms.',
          'Any public-facing communication that references GSA or the internship falls under this policy.',
        ],
      },
      {
        heading: 'Violation Consequences',
        items: [
          '1st offense — Verbal warning and counseling.',
          '2nd offense — Written warning and mandatory training.',
          '3rd offense — Suspension of social media privileges or role reassignment.',
          'Severe violations — Potential termination and law enforcement notification.',
        ],
      },
    ],
  },
]

const repo = 'https://github.com/gsabioinfointernship/onboarding'

export default function OnboardingPage() {
  return (
    <main id="main">
      <div className="wrap pb-12 pt-14 sm:pt-20">
        <h1 className="max-w-4xl text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Intern onboarding guide
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Lab expectations, coding standards, GitHub workflow and conduct guidelines. These evolve
          over time; the{' '}
          <a href={repo} target="_blank" rel="noopener noreferrer" className="link">
            GitHub repository
          </a>{' '}
          has the latest version. Questions go to #general on Slack.
        </p>
      </div>

      <div className="wrap grid gap-10 border-t border-line py-12 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="On this page" className="lg:col-span-3">
          <ul className="space-y-1 lg:sticky lg:top-24">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex min-h-10 items-center font-medium text-muted hover:text-leaf">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-16 lg:col-span-9">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="font-display text-3xl font-semibold tracking-tight">
                {s.title}
              </h2>
              <p className="mt-1 text-lg text-muted">{s.subtitle}</p>
              <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
                {s.blocks.map((b) => (
                  <div key={b.heading} className="border-t-2 border-leaf pt-4">
                    <h3 className="text-lg font-semibold">{b.heading}</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-leaf">
                      {b.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
