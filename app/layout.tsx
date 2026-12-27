import type { Metadata } from 'next'
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const body = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-mono', display: 'swap' })

const SITE = 'https://gsabioinfointernship.github.io'
const TITLE = 'GSA Bioinformatics Internship in Dhaka, Bangladesh'
const DESCRIPTION =
  'A 6-month hybrid bioinformatics internship in Dhaka. Training in genomics, transcriptomics and data science, an independent research project, and expert mentorship.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: '%s | GSA Bioinformatics Internship' },
  description: DESCRIPTION,
  keywords: [
    'bioinformatics internship Bangladesh',
    'GSA bioinformatics internship',
    'bioinformatics training Dhaka',
    'computational biology internship',
    'genomics internship',
    'transcriptomics training',
    'cBLAST University of Dhaka',
    'GNOBB',
    'CHIRAL Bangladesh',
    'DeepBio',
  ],
  authors: [{ name: 'GSA Bioinformatics Internship Team' }],
  // A static PNG: the generated route was served without an image content type on GitHub Pages
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_US',
    siteName: 'GSA Bioinformatics Internship',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'GSA Bioinformatics Internship Program' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og.png'] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'GSA Bioinformatics Internship',
  url: SITE,
  logo: `${SITE}/logos/gsa-wide.png`,
  description: DESCRIPTION,
  address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  sameAs: ['https://github.com/gsabioinfointernship'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
