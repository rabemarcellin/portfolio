export type Fact = {
  label: string;
  text: string;
};

export type Proof = {
  id: string;
  index: string;
  name: string;
  where: string;
  when: string;
  line: string;
  href?: string;
  linkLabel?: string;
  context: string;
  contribution: string;
  method: string;
  skills: string[];
};

export type Offer = {
  title: string;
  text: string;
};

export const promise = {
  kicker: "RABE Marcellin · Développeur full stack · Antananarivo",
  match:
    "Vous êtes au bon endroit si vous cherchez quelqu’un pour prendre une interface déjà en place et la faire avancer.",
  sentence:
    "J’aide les équipes qui ont déjà un produit web à faire avancer l’interface, afin de livrer sans repartir de zéro.",
  how: "Je travaille dans le cadre déjà là : React et TypeScript sur l’écran, branchés sur l’API et le rythme de l’équipe.",
};

export const facts: Fact[] = [
  {
    label: "Qui",
    text: "Développeur full stack. Je prends le produit tel qu’il est, et je livre la partie interface qui m’est confiée.",
  },
  {
    label: "Études",
    text: "ESTI, intégration et développement d’applications. Licence en cours depuis 2021.",
  },
  {
    label: "Depuis",
    text: "Dans le web depuis 2020. En mission depuis 2022, d’abord sur l’intégration, puis sur des produits en React.",
  },
];

export const proofs: Proof[] = [
  {
    id: "myauxilium",
    index: "01",
    name: "myAuxilium",
    where: "Constellation Group",
    when: "Depuis mai 2024",
    line: "L’interface d’une plateforme d’agents IA, tenue et étendue.",
    href: "https://myauxilium.ai",
    linkLabel: "Voir le produit",
    context:
      "myAuxilium sert à travailler, en équipe ou seul, avec des agents IA sur des documents. Le produit était déjà en ligne.",
    contribution:
      "Maintenance de l’interface et nouvelles fonctions, en React, TypeScript et Redux.",
    method:
      "Je ne rouvre pas le produit. Je travaille dans le cadre Redux déjà en place, sur la partie UI.",
    skills: ["React", "TypeScript", "Redux", "Maintenance d’interface"],
  },

  {
    id: "dimension",
    index: "03",
    name: "RAG et application no-code",
    where: "Dimension",
    when: "Mars 2024 – mai 2024",
    line: "Deux besoins, deux façons de faire, sur la même période d’essai.",
    context:
      "Période d’essai. Un système pour interroger des documents, puis une application à poser vite, avec un bot Messenger.",
    contribution:
      "Conception et développement du RAG avec LangChain, Python et LangFlow. Puis une application Bubble et Xano, avec un bot Messenger en Python et Ampalibe.",
    method:
      "Je change d’outil selon le besoin. RAG d’un côté, no-code et bot de l’autre. Je ne force pas une seule stack.",
    skills: ["LangChain", "Python", "LangFlow", "Bubble", "Xano", "Ampalibe"],
  },
];

export const now = {
  where: "Constellation Group",
  when: "Depuis mai 2024",
  context:
    "Je suis toujours sur ce poste. myAuxilium continue. Je contribue aussi à Twisales, une application de centre d’appels VoIP.",
  contribution:
    "L’interface de myAuxilium, en React, TypeScript et Redux. Sur Twisales, une contribution côté Node.js.",
  method:
    "En équipe, je prends la partie qui m’est confiée et je la livre dans le cadre du produit, aligné sur les gens déjà là.",
  solo:
    "Seul, sur mes propres outils — mark[it], Ny Anio, Archive Bot — je pars d’un besoin précis et je livre une tranche petite, en React et TypeScript. Le dépôt est public quand le projet est le mien.",
  skills: ["React", "TypeScript", "Redux", "Node.js"],
};

export const offers: Offer[] = [
  {
    title: "Faire avancer une interface déjà en ligne",
    text: "Maintenance et nouvelles fonctions sur un produit existant, comme sur myAuxilium. React, TypeScript, l’état déjà en place.",
  },
  {
    title: "Tenir une plateforme, de l’écran à l’API",
    text: "Un produit web court, interface et API dans le même geste, comme sur la mission Connekiteo.",
  },
  {
    title: "Poser un flux documentaire ou un bot",
    text: "Un RAG, un bot Messenger, ou un cadre no-code quand c’est l’outil juste, comme pendant la période chez Dimension.",
  },
  {
    title: "Contribuer au web, et au-delà si le projet le demande",
    text: "Site, plateforme de gestion, API, bot. Le web d’abord. Mobile ou bot seulement si le cadre du projet le demande.",
  },
];

export const contact = {
  title: "Si ce profil correspond à ce que vous cherchez maintenant, je suis disponible.",
  note: "Écrivez-moi le produit, le cadre, et ce que vous attendez de l’interface.",
};
