// Shared section frame: heading in a left rail, content on the right.
export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string
  title: string
  intro?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="wrap grid gap-8 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2
              id={`${id}-title`}
              className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
        </header>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  )
}
