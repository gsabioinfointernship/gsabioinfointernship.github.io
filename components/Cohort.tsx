import Section from './Section'
import Person from './Person'

const interns = [
  {
    name: 'Md. Shakil Ahamed',
    photo: '/GSA-C01-Internship/Interns_Photos/Shakil%20Ahamed.jpeg',
    institution: 'Mawlana Bhashani Science and Technology University',
    project:
      'Bioinformatics Analysis of Transcriptomic Data Reveals Molecular Signatures Driving Colorectal Cancer',
    focus: 'Transcriptomics · Cancer Biology',
  },
  {
    name: 'Rahnuma Tabassum',
    photo: '/GSA-C01-Internship/Interns_Photos/Rahnuma%20Tabassum.jpg',
    institution: 'Jagannath University',
    project:
      'Integrated Transcriptomic Meta-Analysis Identifies Pathway Crosstalk and Therapeutic Targets in Hepatocellular Carcinoma',
    focus: 'Meta-Analysis · Liver Cancer',
  },
  {
    name: 'Fayez Ahmad',
    photo: '/GSA-C01-Internship/Interns_Photos/Fayez%20Ahmad.jpg',
    institution: 'Notre Dame College, Dhaka',
    project:
      'Identification of Prognostic Biomarkers in Esophageal Carcinoma through Integrated Bioinformatics Analysis',
    focus: 'Biomarker Discovery · GI Cancer',
  },
  {
    name: 'Sabbir Khan',
    photo: '/GSA-C01-Internship/Interns_Photos/Sabbir%20Khan.png',
    institution: 'Gazipur Agricultural University',
    project:
      'Multi-Omics Meta-Analysis Identifies a Mitotic Signature as a Prognostic and Therapeutic Target in KIRC',
    focus: 'Multi-Omics · Kidney Cancer',
  },
  {
    name: 'Lamisa Manha Aditee',
    photo: '/GSA-C01-Internship/Interns_Photos/lamisa%20manha.JPG',
    institution: 'BRAC University',
    project:
      'Network-Driven Bioinformatics Approach Uncovers Prognostic Signatures and Therapeutic Targets in Pancreatic Ductal Adenocarcinoma',
    focus: 'Network Biology · Pancreatic Cancer',
  },
]

export default function Cohort() {
  return (
    <Section id="cohort" title="Cohort 01" intro="Five researchers, selected from 150+ applications, completed the first cohort in 2025, each with an independent research project.">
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
