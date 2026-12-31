import Image from 'next/image'

export type PersonData = {
  name: string
  photo?: string // omitted: initials placeholder
  line1: string // institution or role
  line2?: string // research focus or organisation
  body?: string
  points?: string[]
  bio?: string // shown in a floating panel behind a button
  bodyLabel?: string
  link?: string
}

export default function Person({ p }: { p: PersonData }) {
  const bioId = `bio-${p.name.toLowerCase().replace(/[^a-z]+/g, '-')}`
  return (
    <li className="border-t border-line pt-6">
      <div className="flex items-center gap-4">
        {p.photo ? (
          <Image
            src={p.photo}
            alt=""
            width={88}
            height={88}
            className="h-[5.5rem] w-[5.5rem] flex-shrink-0 rounded-lg bg-leaf-wash object-cover object-top"
            unoptimized
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-[5.5rem] w-[5.5rem] flex-shrink-0 items-center justify-center rounded-lg bg-leaf-wash font-display text-2xl font-semibold text-leaf"
          >
            {p.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
          </div>
        )}
        <div>
          <h3 className="font-display text-xl font-semibold leading-snug">{p.name}</h3>
          <p className="mt-0.5 text-muted">{p.line1}</p>
          {p.line2 && <p className="mt-0.5 text-sm font-medium text-leaf">{p.line2}</p>}
        </div>
      </div>
      {p.body && (
        <p className="mt-4 leading-relaxed text-ink/85">
          {p.bodyLabel && <span className="font-semibold text-ink">{p.bodyLabel} </span>}
          {p.body}
        </p>
      )}
      {p.points && (
        <ul className="mt-4 space-y-1 leading-relaxed text-ink/85">
          {p.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      )}
      {p.bio && (
        <>
          {/* Native popover: floats above the page, closes on Escape or outside click, no script */}
          <button type="button" popoverTarget={bioId} className="btn-line mt-4">
            Read bio
          </button>
          <div
            id={bioId}
            popover="auto"
            className="w-[min(34rem,calc(100vw-2rem))] rounded-lg border border-line bg-surface p-6 text-ink shadow-2xl backdrop:bg-ink/50 sm:p-8"
          >
            <p className="font-display text-2xl font-semibold leading-snug">{p.name}</p>
            <p className="mt-1 text-muted">{p.line1}</p>
            <p className="mt-4 leading-relaxed">{p.bio}</p>
            <button
              type="button"
              popoverTarget={bioId}
              popoverTargetAction="hide"
              className="btn-solid mt-6"
            >
              Close
            </button>
          </div>
        </>
      )}
      {p.link && (
        <p className="mt-3">
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="link">
            {p.link.replace('https://', '')}
          </a>
        </p>
      )}
    </li>
  )
}
