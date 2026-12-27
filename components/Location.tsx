import Section from './Section'

// Google's embed does not find "cBLAST" by name; the department address pins correctly.
const query = 'Dhaka University Department of Biochemistry and Molecular Biology'

export default function Location() {
  return (
    <Section
      id="location"
      title="Where interns work"
      intro="cBLAST provides the campus, at the University of Dhaka."
    >
      <figure>
        <iframe
          title="Map: cBLAST, University of Dhaka"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`}
          className="h-96 w-full rounded-lg border border-line"
          loading="lazy"
          allowFullScreen
        />
        <figcaption className="mt-3">
          <p className="text-lg font-semibold">cBLAST</p>
          <p>Department of Biochemistry and Molecular Biology, University of Dhaka, Dhaka 1000</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-1 inline-block"
          >
            Open in Google Maps
          </a>
        </figcaption>
      </figure>
    </Section>
  )
}
