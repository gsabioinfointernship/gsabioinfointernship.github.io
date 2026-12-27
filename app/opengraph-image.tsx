import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const alt = 'GSA Bioinformatics Internship — Cohort 02'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          background: '#F7F9F6',
          padding: '64px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Background gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'transparent',
          }}
        />

        {/* Grid lines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(0,106,78,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,106,78,0.06) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Org badges */}
        <div
          style={{
            position: 'absolute',
            top: 48,
            left: 64,
            display: 'flex',
            gap: 10,
          }}
        >
          {['GNOBB', 'cBLAST', 'ASI School of Life'].map((org) => (
            <div
              key={org}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 600,
                color: '#10231D',
                background: '#FFFFFF',
                border: '1px solid #D9E0DB',
                display: 'flex',
              }}
            >
              {org}
            </div>
          ))}
        </div>

        {/* Cohort badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 20,
            padding: '6px 16px',
            borderRadius: 20,
            background: '#FFFFFF',
            border: '1px solid #D9E0DB',
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#C8202C',
              display: 'flex',
            }}
          />
          <span style={{ color: '#10231D', fontSize: 16, fontWeight: 700 }}>
            Cohort 02 is underway
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: 20,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <span style={{ color: '#10231D' }}>GSA Bioinformatics</span>
          <span
            style={{
              color: '#006A4E',
            }}
          >
            Internship Program
          </span>
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 22,
            color: '#4F6059',
            marginBottom: 36,
            maxWidth: 700,
            lineHeight: 1.5,
            display: 'flex',
          }}
        >
          A 6-month hybrid program in Dhaka: hands-on research with expert mentorship.
        </div>

        {/* Bottom row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div
            style={{
              padding: '12px 28px',
              borderRadius: 12,
              background: '#006A4E',
              color: '#ffffff',
              fontSize: 18,
              fontWeight: 700,
              display: 'flex',
            }}
          >
            Meet cohort 02
          </div>
          <span style={{ color: '#4F6059', fontSize: 16, display: 'flex' }}>
            gsabioinfointernship.github.io
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
