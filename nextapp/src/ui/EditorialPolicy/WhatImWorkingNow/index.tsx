import Image from "next/image";
import MarkdownDescription from "@/src/ui/EditorialPolicy/MarkdownDescription";
import AppLinkButton from "../../components/button/AppLinkButton";

const now = [
  {
    name: "myAuxilium",
    logo: "/images/landing-page/projects/logo/myAuxilium.png",
    where: "Constellation Group",
    when: "Depuis mai 2024",
    href: "https://myauxilium.ai",
    linkLabel: "Voir le produit",
    description: `
Je continue à participer au développement de myAuxilium. 
`,
  },
//   {
//     name: "Back-office MR SPOT",
//     logo: "/images/landing-page/projects/logo/MRSPOT_dark.png",
//     where: "MR SPOT",
//     when: "En cours",
//     description: `
// Le site vitrine est en place. MR SPOT, qui vend des UC en ligne, a maintenant besoin d’un outil pour l’entreprise elle-même.

// Je construis leur application de back-office.

// Elle vient à côté du site Next.js et du CMS Strapi déjà en ligne. L’équipe garde ses données, et le back-office sert le travail interne.
// `,
//   },
  {
    name: "Bot Messenger / WhatsApp",
    where: "Page du client",
    when: "En cours",
    description: `
Le bot vend à ta place, reponse instantannée, experience utilisateur en montée, et une entreprise qui s'accroit.

Un bot messenger, un fichier excel/google sheets,  une IA qui parle comme ton partenaire de vente, un backoffice et je les lie entre eux pour t'aider a ne jamais manquer la discussion avec ton future client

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
          className="scroll-mt-24 flex flex-col lg:gap-8 py-10 md:flex-row md:py-16"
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
        <p className="my-4 leading-relaxed text-muted-foreground">
          Dites-moi le produit, ce qui est déjà en place, et ce que vous attendez. Si ça correspond à la façon dont je travaille, je vous réponds.
        </p>
        <div className="flex justify-center">

        <AppLinkButton href="#contact" text="Parlons de votre projet" />
        </div>

      </div>
    </section>
  );
};

export default WhatImWorkingNow;
