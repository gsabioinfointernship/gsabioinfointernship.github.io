import Image from 'next/image'
import Section from './Section'

type Org = { name: string; abbr: string; logo: string; desc: string; role?: string }

const developers: Org[] = [
  {
    name: 'DeepBio Limited',
    abbr: 'DeepBio',
    logo: '/logos/DeepBioLogo.png',
    desc: 'A bioinformatics and AI-driven life science company contributing industry expertise, real-world research projects, and mentorship.',
  },
  {
    name: 'CHIRAL Bangladesh',
    abbr: 'CHIRAL',
    logo: '/logos/chiral-wide.jpg',
    desc: 'A dedicated bioinformatics research lab providing core training, mentorship, and collaborative research support for program participants.',
  },
]

const funders: Org[] = [
  {
    name: 'Global Network of Bangladeshi Biotechnologists',
    abbr: 'GNOBB',
    logo: '/logos/GNOBB.png',
    desc: 'A global network connecting Bangladeshi biotechnologists worldwide, fostering collaboration and knowledge exchange in life sciences.',
  },
  {
    name: 'ASI School of Life',
    abbr: 'ASI',
    logo: '/logos/asi-wide.png',
    desc: 'An academic institution dedicated to life science education and training, providing foundational and advanced coursework in biology.',
  },
]

const campus: Org[] = [
  {
    name: 'Centre for Bioinformatics Learning Advancement and Systematics Training',
    abbr: 'cBLAST',
    logo: '/logos/cBLAST.jpg',
    desc: 'A University of Dhaka centre for bioinformatics learning and training. cBLAST provides the campus where interns work.',
  },
]

function OrgList({ heading, orgs }: { heading: string; orgs: Org[] }) {
  return (
    <div>
      <h3 className="font-display text-xl font-semibold">{heading}</h3>
      <ul className="mt-4">
        {orgs.map((org) => (
          <li key={org.abbr} className="flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:gap-6">
            <Image
              src={org.logo}
              alt=""
              width={160}
              height={80}
              className="h-20 w-40 flex-shrink-0 rounded-lg border border-line bg-white object-contain p-3"
              unoptimized
            />
            <div>
              <h4 className="text-lg font-semibold leading-snug">
                {org.name}
                {org.abbr !== org.name && !org.name.includes(org.abbr) && (
                  <span className="font-normal text-muted"> ({org.abbr})</span>
                )}
              </h4>
              {org.role && <p className="mt-0.5 text-sm font-medium text-leaf">{org.role}</p>}
              <p className="mt-2 max-w-prose leading-relaxed text-muted">{org.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Organizations() {
  return (
    <Section
      id="organizations"
      title="Who is behind it"
      intro="Five organizations, each with a clear part: two built and teach the program, two fund it, one gives it a home."
    >
      <div className="space-y-12">
        <OrgList heading="Developed and taught by" orgs={developers} />
        <OrgList heading="Funded by" orgs={funders} />
        <OrgList heading="Campus provided by" orgs={campus} />
      </div>
    </Section>
  )
}
