const facts = [
  {
    label: "Métier",
    text: "Développeur full stack. De l’interface jusqu’à l’API.",
  },
  {
    label: "Études",
    text: "ESTI, intégration et développement d’applications. Licence en cours depuis 2021.",
  },
  {
    label: "Langues",
    text: "Malagasy, natif. Français, couramment. Anglais, moyen.",
  },
];

const steps = [
  { when: "2024 —", name: "Constellation Group", role: "Développeur React/TypeScript" },
  { when: "2025", name: "Connekiteo", role: "Développeur React/FastAPI" },
  { when: "2024", name: "Dimension", role: "Apprenti IA et développeur no-code" },
  { when: "2023", name: "LCOM", role: "Développeur React" },
  { when: "2022", name: "Iteam-$", role: "Membre" },
  { when: "2022", name: "IT Builder", role: "Alternant intégrateur web" },
  { when: "2021 —", name: "ESTI", role: "Études en intégration et développement" },
  { when: "2020", name: "Univers Informatique", role: "Stage de découverte" },
  { when: "2020", name: "Programme SESAME", role: "Boursier" },
];

const WhoIAm = () => {
  return (
    <section id="profil" className="scroll-mt-24">
      <h2 className="mt-8 text-2xl font-medium">Qui je suis</h2>
      <div className="mt-8 grid min-w-0 gap-8">
        {facts.map((fact) => (
          <div key={fact.label} className="grid gap-2 md:grid-cols-[7rem_1fr]">
            <p className="font-mono text-sm text-success">{fact.label}</p>
            <p className="leading-relaxed text-muted-foreground">{fact.text}</p>
          </div>
        ))}
        <div className="min-w-0">
          <p className="font-mono text-sm text-success">Parcours</p>
          <ol className="mt-4 flex flex-wrap">
            {steps.map((step) => (
              <li key={`${step.when}-${step.name}`} className="relative w-1/2 pt-5 pb-6 sm:w-48">
                <span className="absolute left-0 right-0 top-[3px] h-px bg-border" />
                <span className="absolute left-0 top-0 size-2 rounded-full bg-success" />
                <p className="font-mono text-xs text-success">{step.when}</p>
                <p className="mt-1 pr-3 text-sm leading-tight">{step.name}</p>
                <p className="mt-1 pr-3 text-xs leading-tight text-muted-foreground">{step.role}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default WhoIAm;
