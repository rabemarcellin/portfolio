
const SocialProof = () => {
    const command = "ls preuves"
    const proofs = [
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
    return (
        <section id="preuves">
            <h2 className="mt-8 text-2xl font-medium">Trois preuves</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                Trois missions où le cadre était déjà posé, et où je m’y suis adapté.
            </p>
            <ol className="mt-8 divide-y divide-border border-y border-border">
                {proofs.map((proof) => (
                    <li key={proof.id}>
                        <a href={`#${proof.id}`} className="grid gap-2 py-5 md:grid-cols-[4.5rem_1fr]">
                            <span className="font-mono text-sm text-success">{proof.index}</span>
                            <span>
                                <span className="block font-medium">{proof.name}</span>
                                <span className="mt-1 block text-sm text-muted-foreground">
                                    {proof.where} · {proof.line}
                                </span>
                            </span>
                        </a>
                    </li>
                ))}
            </ol>
        </section>)
}

export default SocialProof