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
myAuxilium est une plateforme d’IA, concurrente de ChatGPT, chez Constellation Group. J’y contribue depuis plus de deux ans. J’y suis entré comme stagiaire, et je continue aujourd’hui en freelance.

Je ne participe qu’au front, en React et Vite, avec TypeScript et Redux. J’y tiens les systèmes d’authentification et l’affichage des réponses de l’IA. Le back est en FastAPI : je peux le lire et le comprendre, et je n’y livre pas de code.

En parallèle, je travaille avec les PMO et le chef de projet. Nous définissons les tâches et nous les suivons selon Scrum. J’assiste l’équipe DevOps pendant les déploiements, et je récupère les retours. J’accompagne aussi les nouveaux stagiaires pour les intégrer au projet front.

Le produit est déjà en ligne. Je reste sur le front déjà en place, et je m’aligne sur le Scrum de l’équipe.

- React
- Vite
- TypeScript
- Redux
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
Twisales est une application de centre d’appels VoIP, elle aussi chez Constellation Group.

J’y ai traité les retours clients. Le back et le front sont en Node.js, sur une structure MVC, et j’ai travaillé des deux côtés. Le suivi se faisait avec le chef de projet et les PMO.

Je suis resté dans la structure MVC déjà en place, du back jusqu’au front.

- Node.js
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
MR SPOT vend des UC en ligne. Il leur fallait un site vitrine pour présenter l’activité.

J’ai fait ce site avec Next.js. Les données sont tenues dans Strapi, qui sert de CMS.

Le contenu vit dans Strapi. Le site l’affiche, et l’équipe peut le mettre à jour sans repasser par le code.

- Next.js
- Strapi
`,
  },
];

const HowIContributeToEachProject = () => {
  return (
    <section id="preuves" className="scroll-mt-24">
      {proofs.map((proof) => (
        <article key={proof.id} id={proof.id} className="scroll-mt-24 flex flex-col gap-8 py-10 md:flex-row md:py-16">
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
