import Image from 'next/image'
import Section from './Section'

const specs = [
  ['Dedicated workstations', 'High-performance desktop PCs purpose-built for bioinformatics analysis, multi-omics pipelines, and data-intensive research.'],
  ['Uninterrupted power', 'An EcoFlow backup power station keeps long compute runs and analyses going through power outages.'],
  ['Connected research hub', 'Fully networked lab environment set up for collaborative research and remote data access.'],
  ['GNOBB and ASI Bioinformatics Hub', 'Official hub jointly established by GNOBB and ASI School of Life as a dedicated space for computational life science.'],
]

export default function Labs() {
  return (
    <Section
      id="lab"
      title="The lab"
      intro="Interns work on the cBLAST campus at the University of Dhaka, on machines built for the job."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <figure className="sm:col-span-2">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-leaf-wash">
            <Image
              src="/labs/cblast-lab.jpg"
              alt="Lab room with three desktop workstations and large monitors"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <figcaption className="mt-2 text-sm text-muted">The intern lab</figcaption>
        </figure>
        <figure>
          <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-surface sm:aspect-auto sm:h-[calc(100%-1.75rem)]">
            <Image
              src="/labs/power_station.jpeg"
              alt="EcoFlow power station"
              fill
              className="object-contain p-6"
              unoptimized
            />
          </div>
          <figcaption className="mt-2 text-sm text-muted">Backup power station</figcaption>
        </figure>
      </div>

      <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
        {specs.map(([term, desc]) => (
          <div key={term} className="border-t border-line py-5">
            <dt className="text-lg font-semibold">{term}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted">{desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
