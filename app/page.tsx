import Hero from '@/components/Hero'
import About from '@/components/About'
import Organizations from '@/components/Organizations'
import ProgramHighlights from '@/components/ProgramHighlights'
import Outputs from '@/components/Outputs'
import Labs from '@/components/Labs'
import Cohort02 from '@/components/Cohort02'
import Cohort from '@/components/Cohort'
import Mentors from '@/components/Mentors'
import Gallery from '@/components/Gallery'
import Camp from '@/components/Camp'
import Apply from '@/components/Apply'
import Location from '@/components/Location'

// no openGraph here: a page-level openGraph replaces the layout's whole block, image included
export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Organizations />
      <ProgramHighlights />
      <Outputs />
      <Labs />
      <Cohort02 />
      <Cohort />
      <Mentors />
      <Gallery />
      <Camp />
      <Apply />
      <Location />
    </main>
  )
}
