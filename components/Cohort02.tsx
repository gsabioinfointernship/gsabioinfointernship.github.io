import Section from './Section'
import Person from './Person'

const interns = [
  {
    name: 'Dhruba Chowdhury',
    photo: '/GSA-C02-Internship/Dhruba_Chowdhury.png',
    institution: 'University of Dhaka',
    focus: 'Multi-Omics · Cancer Subtypes',
    project: 'Chemotherapy Remodeling of the PDAC TME and the TIGIT Axis: Cross-Cohort Analysis',
  },
  {
    name: 'Md. Aftabur Rahman',
    photo: '/GSA-C02-Internship/Md.%20Aftabur_Rahman.jpg',
    institution: 'Jahangirnagar University',
    focus: 'Transcriptomics · Drug Discovery',
    project: 'EBV-Antigen-Specific TCR Clonotype Fate in Nasopharyngeal Carcinoma',
  },
  {
    name: 'Tahia Aswad Arony',
    photo: '/GSA-C02-Internship/Arony_Aswad.jpeg',
    institution: 'North South University',
    focus: 'Genomics · Computational Neuroscience',
    project: 'Reproducible Spatial Organization of Cell-State Programs in Diffuse Midline Glioma',
  },
  {
    name: 'Mahmuda Hoque',
    photo: '/GSA-C02-Internship/Mahmuda_Hoque.jpg',
    institution: 'BRAC University',
    focus: 'AMR · Host–Microbe Interactions',
    project: 'Chemotherapy-Induced Tumor Cell State Dynamics in Osteosarcoma',
  },
  {
    name: 'Tasfia Nawar',
    photo: '/GSA-C02-Internship/Tasfia_Nawar.jpg',
    institution: 'North South University',
    // focus not supplied yet; the previous value belonged to another intern
    focus: '',
    project: 'Cross-Cohort Meta-Analysis of Acral Melanoma',
  },
  // Not formally selected interns: accommodated in this cohort to support BMB, University of Dhaka
  {
    name: 'Toewkir Hasan',
    institution: 'Biochemistry and Molecular Biology, University of Dhaka',
    focus: 'Affiliate participant',
  },
  {
    name: 'Nipa Mandal',
    institution: 'Biochemistry and Molecular Biology, University of Dhaka',
    focus: 'Affiliate participant',
  },
]

export default function Cohort02() {
  return (
    <Section id="cohort-c02" title="Cohort 02" intro="Five researchers selected from 165+ applications in 2026, each now working on an independent research project. Two affiliate participants from the University of Dhaka also join this cohort.">
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {interns.map((i) => (
          <Person
            key={i.name}
            p={{ name: i.name, photo: i.photo, line1: i.institution, line2: i.focus, bodyLabel: 'Project:', body: i.project }}
          />
        ))}
      </ul>
    </Section>
  )
}
