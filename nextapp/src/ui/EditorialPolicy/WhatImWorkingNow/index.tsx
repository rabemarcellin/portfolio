import Image from "next/image";
import MarkdownDescription from "@/src/ui/EditorialPolicy/MarkdownDescription";

const now = [
  {
    name: "myAuxilium",
    logo: "/images/landing-page/projects/logo/myAuxilium.png",
    where: "Constellation Group",
    when: "Depuis mai 2024",
    href: "https://myauxilium.ai",
    linkLabel: "Voir le produit",
    description: `
Je continue sur myAuxilium. J’y suis passé de stagiaire à freelance, et je reste sur le front.

Je reste sur React et Vite, avec TypeScript et Redux : authentification, et affichage des réponses de l’IA. Je définis et je suis les tâches en Scrum avec les PMO et le chef de projet. J’assiste toujours l’équipe DevOps au déploiement, je récupère les retours, et j’intègre les nouveaux stagiaires au projet front.

Même produit, même front. Quand l’écran dépend du back, je lis le FastAPI pour comprendre ce qu’il faut afficher, et je livre côté React.

- React
- Vite
- TypeScript
- Redux
`,
  },
  {
    name: "Back-office MR SPOT",
    logo: "/images/landing-page/projects/logo/MRSPOT_dark.png",
    where: "MR SPOT",
    when: "En cours",
    description: `
Le site vitrine est en place. MR SPOT, qui vend des UC en ligne, a maintenant besoin d’un outil pour l’entreprise elle-même.

Je construis leur application de back-office.

Elle vient à côté du site Next.js et du CMS Strapi déjà en ligne. L’équipe garde ses données, et le back-office sert le travail interne.
`,
  },
  {
    name: "Bot Messenger / WhatsApp",
    where: "Page du client",
    when: "En cours",
    description: `
Le client répond à ses clients sur Facebook Messenger et sur WhatsApp. Les informations à donner sont déjà dans ses fichiers Excel ou Google Sheets.

Je mets à disposition un bot alimenté par l’IA, relié en back-office à ces fichiers. Le bot parle sur la page et répond au client.

Je garde la page que le client a déjà, et le fichier qu’il tient déjà. Le bot s’y branche, au lieu d’ouvrir un autre outil.

- Messenger
- WhatsApp
- IA
- Excel
- Google Sheets
`,
  },
];

const WhatImWorkingNow = () => {
  return (
    <section>
      {now.map((item, index) => (
        <article
          key={item.name}
          id={index === 0 ? "maintenant" : undefined}
          className="scroll-mt-24 flex flex-col gap-8 py-10 md:flex-row md:py-16"
        >
          <div className="w-full md:w-72 md:shrink-0">
            <div className="mb-4">Sur quoi je suis maintenant</div>
            <h2 className="mt-3 text-3xl font-medium md:text-4xl">{item.name}</h2>
            <p className="mt-8 font-mono text-sm text-muted-foreground">
              {item.where} · {item.when}
            </p>
            {item.logo && (
              <Image
                src={item.logo}
                alt={item.name}
                width={100}
                height={100}
                className="w-40 grayscale brightness-0 opacity-85 dark:invert"
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <MarkdownDescription content={item.description} />
            {item.href && (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-block font-mono text-sm text-info underline underline-offset-4"
              >
                {item.linkLabel}
              </a>
            )}
          </div>
        </article>
      ))}
      <div className="mx-auto max-w-xl py-16 text-center">
        <h2 className="text-3xl font-medium md:text-4xl">Votre projet a déjà un cadre</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Dites-moi le produit, ce qui est déjà en place, et ce que vous attendez. Si ça correspond à la façon dont je travaille, je vous réponds.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block bg-success px-5 py-3 font-mono text-sm text-success-foreground"
        >
          Parlons de votre projet
        </a>
      </div>
    </section>
  );
};

export default WhatImWorkingNow;
