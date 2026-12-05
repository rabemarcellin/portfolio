import Image from "next/image";

const certificates = [
  {
    src: "/images/certificates/uxui.png",
    alt: "Certificat de formation UX/UI Design sur Figma, Orange Digital Center, septembre 2023",
    title: "UX/UI Design sur Figma",
    detail: "Orange Digital Center · Septembre 2023",
  },
  {
    src: "/images/certificates/hackathon%20(1).png",
    alt: "Certificat de participation au hackathon inter-universitaire 2022",
    title: "Hackathon inter-universitaire",
    detail: "Avril 2022",
  },
];

const ExtraActivities = () => {
  return (
    <section id="extras" className="scroll-mt-24 my-10">
      <h2 className="text-2xl font-medium">Activités extra</h2>
      <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
        Formations et participations, à côté des missions.
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {certificates.map((certificate) => (
          <li key={certificate.src}>
            <a href={certificate.src} target="_blank" rel="noreferrer" className="block">
              <Image
                src={certificate.src}
                alt={certificate.alt}
                width={1600}
                height={1200}
                className="h-auto w-full border border-border"
              />
            </a>
            <p className="mt-3 text-sm">{certificate.title}</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">{certificate.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ExtraActivities;
