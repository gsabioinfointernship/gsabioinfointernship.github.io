import Section from './Section'
import Person from './Person'

const mentors = [
  {
    name: 'Md. Jubayer Hossain',
    bio: 'A bioinformatician and educator who founded DeepBio Limited and CHIRAL Bangladesh to advance bioinformatics research and training. His work spans genomics, transcriptomics, and cancer bioinformatics, with a focus on making research skills accessible to all.',
    photo: '/people/jubayer.jpg',
    title: 'Program Lead',
    affiliations: ['Founder & CEO, DeepBio Limited', 'Founder, CHIRAL Bangladesh'],
  },
  {
    name: 'Prof. Dr. Zeba I. Seraj',
    bio: "An internationally recognized plant biotechnologist and molecular biologist with decades of experience in genomics, stress biology, and scientific capacity building across South Asia. A driving force behind GNOBB's educational mission.",
    photo: '/people/Zeba-I-Seraj-Ph-D.jpg',
    title: 'Supervisor',
    affiliations: [
      'BRAC University',
      'Retired, Department of Biochemistry and Molecular Biology',
      'Ex-Director, cBLAST',
      'President, GNOBB',
    ],
  },
  {
    name: 'Md. Muhibullah Shahjahan',
    bio: 'A dedicated bioinformatics researcher and trainer contributing industry expertise and data science skills to the internship. Guides interns through real-world research workflows and computational biology best practices.',
    photo: '/people/muhib.jpg',
    title: 'Program Coordinator',
    affiliations: ['DeepBio Limited'],
  },
]

export default function Mentors() {
  return (
    <Section
      id="mentors"
      title="Team"
      intro="The people who lead and teach the program."
    >
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {mentors.map((m) => (
          <Person
            key={m.name}
            p={{
              name: m.name,
              photo: m.photo,
              line1: m.title, // role within the GSA internship
              bio: m.bio,
              points: m.affiliations,
            }}
          />
        ))}
      </ul>
    </Section>
  )
}
