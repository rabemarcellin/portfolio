import Image from "next/image";
import MarkdownDescription from "@/src/ui/EditorialPolicy/MarkdownDescription";

const proofs = [
  {
    id: "myauxilium",
    name: "myAuxilium",
    logo: "/images/landing-page/projects/logo/myAuxilium.png",
    where: "Constellation Group",
    when: "Depuis mai 2024",
    href: "https://myauxilium.ai",
    linkLabel: "Voir le produit",
    description: `
myAuxilium est une plateforme, ou des agents AI collaborent avec organisation et équipe pour gagner du temps et de productivité.

De stagiare à freelance, jusqu'à l'accompagnement des nouveaux stagiaires.
On a construit myAuxilium avec une organisation qui mène à une feature en ligne: discuter et planifier la nouvelle besoin de l'application avec les Product Owner et le Chef de projet.
De deux, dans la partie coding, je suis chargé de la partie UI du projet, assisté avec Cursor, et en etroite collaboration avec l'équipe backend. De trois, aligner l'application avec l'équipe devOps avant le déploiement.

- React
- Redux 
- TypeScript
- Tailwind CSS 
- MySQL
- FastAPI
- Figma
- Cursor
- Scrum
`,
  },
  {
    id: "twisales",
    name: "Twisales",
    logo: "/images/landing-page/projects/logo/Twifone.png",
    where: "Constellation Group",
    href: "https://www.twifone.com",
    linkLabel: "Voir Twisales",
    description: `
Twisales est une application de centre d’appels VoIP.

Je traite les tâches consigné par le Product Owner. Le travail et revue par le Chef de projet et validé par les tests fonctionnels du Product Owner.

- ExpressJs
- MongoDB
- MVC
`,
  },
  {
    id: "mrspot",
    name: "MR SPOT",
    logo: "/images/landing-page/projects/logo/MRSPOT_dark.png",
    where: "MR SPOT",
    when: "Depuis novembre 2026",
    href: "https://mrspot.com",
    linkLabel: "Voir le site",
    description: `
MR SPOT, c'est la marque qui te construit tout ton setup gaming / workspace, pièces, déco et accessoires sur commande, avec garantie et SAV, et qui propose aussi des solutions tech et logiciels pour les entreprises.

J'ai construit le site vitrine avec Next.js et Strapi.

- Next.js
- Strapi
`,
  },
];

const HowIContributeToEachProject = () => {
  return (
    <section id="preuves" className="scroll-mt-24">
      {proofs.map((proof) => (
        <article key={proof.id} id={proof.id} className="scroll-mt-24 flex flex-col lg:gap-8 py-10 md:flex-row md:py-16">
          <div className="w-full md:w-72 md:shrink-0">
            <div className="mb-4">Comment j&apos;ai contribué à</div>
            <h2 className="mt-3 text-3xl font-medium md:text-4xl">{proof.name}</h2>
            <p className="mt-8 font-mono text-sm text-muted-foreground">
              {proof.when ? `${proof.where} · ${proof.when}` : proof.where}
            </p>
            {proof.logo && (
              <Image
                src={proof.logo}
                alt={proof.name}
                width={100}
                height={100}
                className="w-40 grayscale brightness-0 opacity-85 dark:invert"
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <MarkdownDescription content={proof.description} />
            <a
              href={proof.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block font-mono text-sm text-info underline underline-offset-4"
            >
              {proof.linkLabel}
            </a>
          </div>
        </article>
      ))}
    </section>
  );
};

export default HowIContributeToEachProject;
