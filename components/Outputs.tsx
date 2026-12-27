// The one section on a dark band: these two deliverables are the point of the internship.
const outputs = [
  {
    title: 'A conference presentation',
    body: 'Each intern presents their project at a scientific conference, as a talk or a poster.',
    rules: [
      'Abstracts go to your mentor for review one week before the submission deadline.',
      'Talks are rehearsed in front of the team first, for feedback.',
    ],
  },
  {
    title: 'A preprint',
    body: 'Each intern writes their project up as a manuscript and posts it as a preprint.',
    rules: [
      'Authorship follows ICMJE standards.',
      'Code is reproducible and under version control, and generated data is deposited in a public repository.',
    ],
  },
]

export default function Outputs() {
  return (
    <section id="outputs" aria-labelledby="outputs-title" className="bg-leaf-deep text-white">
      <div className="wrap grid gap-8 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <header className="lg:col-span-4">
          <h2
            id="outputs-title"
            className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Two things every intern must deliver
          </h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-white/80">
            The internship is judged by research output. Training, mentoring and the final four
            weeks all build toward these two.
          </p>
        </header>

        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {outputs.map((o) => (
            <li key={o.title} className="border-t-2 border-white pt-5">
              <p className="font-medium text-white/80">Required</p>
              <h3 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">{o.title}</h3>
              <p className="mt-3 text-lg leading-relaxed">{o.body}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-white/80">
                {o.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
