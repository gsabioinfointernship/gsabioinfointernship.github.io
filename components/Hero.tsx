import Image from 'next/image'
import Link from 'next/link'

// Illustrative multiple sequence alignment: one reference, four rows with a few variants.
const REF = 'ATGGCGTCAGGTACCTTAGCGATCGGCTAAGCTTGCAACGTTAGGCCATGAACGTCTGATTC'
const VARIANTS: Record<number, string>[] = [
  {},
  { 7: 'T', 23: 'G', 41: 'A' },
  { 7: 'T', 15: '-', 16: '-', 48: 'C' },
  { 23: 'G', 30: 'T', 48: 'C', 55: 'A' },
  { 3: 'A', 30: 'T', 41: 'A' },
]

const variantStyle: Record<string, string> = {
  A: 'bg-nt-a text-white',
  C: 'bg-nt-c text-white',
  G: 'bg-nt-g text-white',
  T: 'bg-nt-t text-white',
  '-': 'bg-line text-muted',
}

// w/h are the files' real pixel sizes; logos are wordmarks, so they are sized by height
const orgs = [
  { src: '/logos/DeepBioLogo.png', name: 'DeepBio Limited', w: 707, h: 353 },
  { src: '/logos/chiral-wide.jpg', name: 'CHIRAL Bangladesh', w: 800, h: 400 },
  { src: '/logos/GNOBB.png', name: 'GNOBB', w: 225, h: 225 },
  { src: '/logos/asi-wide.png', name: 'ASI School of Life', w: 877, h: 401 },
  { src: '/logos/cBLAST.jpg', name: 'cBLAST', w: 210, h: 80 },
]

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="wrap pb-10 pt-14 sm:pt-20">
        <p className="flex items-center gap-2 font-medium text-muted">
          <span className="h-2.5 w-2.5 rounded-full bg-signal" aria-hidden />
          Cohort 03 applications: 31 December 2026 to 10 January 2027
        </p>

        <h1
          id="hero-title"
          className="mt-5 max-w-5xl text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Six months inside real bioinformatics research.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          The GSA Bioinformatics Internship is a hybrid program in Dhaka. Interns train in genomics,
          transcriptomics and data science, then carry out their own research project with a mentor.
        </p>
        <p className="mt-4 max-w-2xl text-lg font-semibold leading-relaxed">
          Highly competitive and selective: only 5 interns per cohort, chosen from 150+
          applications.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#apply" className="btn-solid">
            Apply for cohort 03
          </Link>
          <Link href="/#cohort-c02" className="btn-line">
            Meet cohort 02
          </Link>
        </div>
      </div>

      {/* Alignment runs off the right edge on purpose */}
      <div className="wrap" aria-hidden>
        <div className="space-y-1 font-mono text-sm font-medium">
          {VARIANTS.map((row, r) => (
            <div key={r} className="flex gap-1 whitespace-nowrap">
              {REF.split('').map((ref, i) => {
                const base = row[i]
                return (
                  <span
                    key={i}
                    className={`flex h-8 w-7 flex-shrink-0 items-center justify-center rounded-sm ${
                      base ? variantStyle[base] : 'bg-surface text-ink/45'
                    }`}
                  >
                    {base ?? ref}
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap pb-16 pt-4">
        <p className="text-sm text-muted">
          A multiple sequence alignment, the kind of data interns learn to read. Coloured cells
          differ from the first row.
        </p>

        <ul aria-label="Partner organizations" className="mt-10 flex flex-wrap items-center gap-3">
          {orgs.map((o) => (
            <li key={o.name} className="flex h-20 items-center rounded-lg border border-line bg-white px-5">
              <Image src={o.src} alt={o.name} width={o.w} height={o.h} className="h-12 w-auto" unoptimized />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
