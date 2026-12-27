'use client'

import { useEffect, useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Section from './Section'

const conferencePhotos = [
  'BeautyPlus_20251221120540571_save.jpg',
  'BeautyPlus_20251221193847218_save.jpg',
  'BeautyPlus_20251221195642114_save.jpg',
  'BeautyPlus_20251221195753331_save.jpg',
  'BeautyPlus_20251221200103205_save.jpg',
  'BeautyPlus_20251222025835252_save.jpg',
  'BeautyPlus_20251222030736075_save.jpg',
  'BeautyPlus_20251222081427451_save.jpg',
  '02.jpeg',
  '03.jpeg',
  '04.jpeg',
  '1767082830873.jpg',
  '1767082831323.jpg',
  '20251221_115317.jpg',
  'IMG_20251221_111536.jpg',
  'IMG_20251221_141454.jpg',
  'IMG-20251221-WA0082.jpg',
  'IMG-20251223-WA0264.jpg',
]

const workshopPhotos = [
  '586014144_1143258794688060_5260234424620418716_n.jpg',
  '588212936_1144946691185937_1027922563898163561_n.jpg',
  '588435394_1145362251144381_50358353965836363_n.jpg',
  '590043488_1148609044153035_7553094379091837552_n.jpg',
  '590403272_1148583860822220_1552284265918460223_n.jpg',
  '590966599_1147809134233026_3153957624629663782_n.jpg',
  '591733151_1150111974002742_8665638731691896_n.jpg',
  '595147931_1157049103309029_8999578515046597541_n.jpg',
  '595305071_1156579573355982_4173115806778103108_n.jpg',
  '595344272_1156616466685626_6913002362219957925_n.jpg',
  '596307944_1156605356686737_5020369435879447677_n.jpg',
  '596402145_1156602360020370_3142451241964390097_n.jpg',
  '596407046_1156586270021979_1012057550362351507_n.jpg',
  '597801594_1157878006559472_3007094002852827582_n.jpg',
]


const cohort02Photos = Array.from({ length: 11 }, (_, i) => `c02-${String(i + 1).padStart(2, '0')}.jpg`)

const albums = {
  cohort02: { label: 'Cohort 02', path: '/GSA-C02-Internship/Photos/', photos: cohort02Photos },
  conference: { label: 'Conference', path: '/GSA-C01-Internship/Conference_Photos/', photos: conferencePhotos },
  workshop: { label: 'Workshops', path: '/GSA-C01-Internship/Workshop_Photos/', photos: workshopPhotos },
}
type Album = keyof typeof albums

export default function Gallery() {
  const [album, setAlbum] = useState<Album>('cohort02')
  const [idx, setIdx] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const { label, path, photos } = albums[album]
  const step = (d: 1 | -1) => setIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length))

  // Native dialog gives focus trap, Escape and focus return for free
  useEffect(() => {
    const d = dialogRef.current
    if (idx !== null && d && !d.open) d.showModal()
  }, [idx])

  return (
    <Section
      id="gallery"
      title="Life inside the internship"
      intro="Working sessions, workshops and conferences from both cohorts."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Album">
        {(Object.keys(albums) as Album[]).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAlbum(a)}
            aria-pressed={album === a}
            className={`min-h-11 rounded-md border px-5 font-semibold transition-colors ${
              album === a ? 'border-leaf bg-leaf text-white' : 'border-ink/25 hover:border-ink'
            }`}
          >
            {albums[a].label} ({albums[a].photos.length})
          </button>
        ))}
      </div>

      <ul key={album} className="mt-6 columns-2 gap-3 md:columns-3">
        {photos.map((file, i) => (
          <li key={file} className="mb-3 break-inside-avoid">
            <button type="button" onClick={() => setIdx(i)} className="block w-full overflow-hidden rounded-lg bg-leaf-wash">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={path + file}
                alt={`${label} photo ${i + 1} of ${photos.length}`}
                loading="lazy"
                decoding="async"
                className="w-full transition-opacity hover:opacity-90"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${label} photos`}
        onClose={() => setIdx(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-ink"
      >
        {idx !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-3 py-2">
              <p className="px-2 font-mono text-sm">
                {idx + 1} / {photos.length}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-white/10"
              >
                <X size={26} />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center px-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={path + photos[idx]}
                alt={`${label} photo ${idx + 1} of ${photos.length}`}
                className="max-h-full max-w-full rounded-md object-contain"
              />
            </div>
            <div className="flex justify-center gap-3 py-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="flex h-12 w-16 items-center justify-center rounded-md hover:bg-white/10"
              >
                <ChevronLeft size={30} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="flex h-12 w-16 items-center justify-center rounded-md hover:bg-white/10"
              >
                <ChevronRight size={30} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </Section>
  )
}
