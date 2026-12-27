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

export const metadata: Metadata = {
  metadataBase: new URL('https://gsabioinfointernship.github.io'),
  title: {
    default: 'GSA Bioinformatics Internship — Training the Next Generation of Computational Biologists in Bangladesh',
    template: '%s | GSA Bioinformatics Internship',
  },
  description:
    'GSA Bioinformatics Internship — a 6-month hybrid program in Bangladesh, developed by DeepBio and CHIRAL Bangladesh, funded by GNOBB and ASI School of Life, on the cBLAST campus at the University of Dhaka. Meet our Cohort 02 interns. Hands-on training, expert mentorship, and publication-ready research.',
  keywords: [
    'bioinformatics internship Bangladesh',
    'GSA bioinformatics',
    'GNOBB internship',
    'computational biology training',
    'bioinformatics cohort 2025',
    'CHIRAL Bangladesh',
    'DeepBio',
    'life sciences research Bangladesh',
    'genomics internship',
    'transcriptomics training',
  ],
  authors: [{ name: 'GSA Bioinformatics Internship Team' }],
  openGraph: {
    title: 'GSA Bioinformatics Internship — Cohort 02',
    description:
      'A 6-month hybrid bioinformatics internship in Bangladesh. Hands-on research, expert mentorship from CHIRAL Bangladesh & DeepBio, and publication-ready projects. Meet our Cohort 02 interns.',
    type: 'website',
    locale: 'en_US',
    url: 'https://gsabioinfointernship.github.io',
    siteName: 'GSA Bioinformatics Internship',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GSA Bioinformatics Internship — Cohort 02',
    description: '6-month hybrid bioinformatics internship in Bangladesh. Meet our Cohort 02 interns. Funded by GNOBB and ASI School of Life, on the cBLAST campus.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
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
