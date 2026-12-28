import Image from 'next/image'
import Link from 'next/link'

const columns: { title: string; items: { label: string; href?: string }[] }[] = [
  {
    title: 'Program',
    items: [
      { label: 'About', href: '/#about' },
      { label: 'What interns do', href: '/#program' },
      { label: 'Required outputs', href: '/#outputs' },
      { label: 'Lab', href: '/#lab' },
      { label: 'Cohort 02', href: '/#cohort-c02' },
      { label: 'Cohort 01', href: '/#cohort' },
      { label: 'Bioinformatics camp', href: '/#camp' },
      { label: 'Admissions', href: '/#apply' },
    ],
  },
  {
    // Organisations without a confirmed website are listed as plain text
    title: 'Organizations',
    items: [
      { label: 'GNOBB', href: 'https://gnobb.org' },
      { label: 'cBLAST', href: 'https://cblast.du.ac.bd/' },
      { label: 'ASI School of Life' },
      { label: 'CHIRAL Bangladesh', href: 'https://chiralbd.github.io/' },
      { label: 'DeepBio Limited', href: 'https://deepbioltd.com/' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Onboarding guide', href: '/onboarding' },
      { label: 'GitHub organization', href: 'https://github.com/gsabioinfointernship' },
      { label: 'Photo gallery', href: '/#gallery' },
      { label: 'Location', href: '/#location' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-leaf-deep text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-6">
          <span className="inline-block rounded-md bg-white px-4 py-2">
            <Image
              src="/logos/gsa-wide.png"
              alt="GSA Bioinformatics Internship"
              width={809}
              height={387}
              className="h-16 w-auto"
              unoptimized
            />
          </span>
          <p className="mt-4 max-w-sm leading-relaxed text-white/80">
            Developed by DeepBio and CHIRAL Bangladesh, funded by GNOBB and ASI School of Life, and
            based on the cBLAST campus at the University of Dhaka.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="lg:col-span-2">
            <h2 className="font-semibold">{col.title}</h2>
            <ul className="mt-3 space-y-2 text-white/80">
              {col.items.map((item) => (
                <li key={item.label}>
                  {!item.href ? (
                    item.label
                  ) : item.href.startsWith('http') ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-white hover:underline"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="underline-offset-4 hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-2 py-5 text-sm text-white/75 sm:flex-row sm:justify-between">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} GSA Bioinformatics Internship. All rights reserved.
          </p>
          <p>
            Developed by{' '}
            <a
              href="https://mdjubayerhossain.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4"
            >
              Md. Jubayer Hossain
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
