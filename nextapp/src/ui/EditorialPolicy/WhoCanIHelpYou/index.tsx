import { getAllStacks } from "@/src/lib/api/queries/skills";

const command = "help"
const offers = [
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


const WhoCanIHelpYou = async () => {
    const myAllStacks = await getAllStacks();

    return (
        <section id="services" className="scroll-mt-24">
            <h2 className="mt-8 text-2xl font-medium">Comment je peux vous aider</h2>
            
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                Le même geste que dans les missions ci-dessus. Voici où je peux le refaire.
            </p>
            <div className="mt-10 grid gap-8">
                {offers.map((offer, index) => (
                    <div key={offer.title} className="grid gap-2 md:grid-cols-[4.5rem_1fr]">
                        <p className="font-mono text-sm text-success">
                            {String(index + 1).padStart(2, "0")}
                        </p>
                        <div>
                            <h3 className="font-medium">{offer.title}</h3>
                            <p className="mt-2 leading-relaxed text-muted-foreground">{offer.text}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex flex-wrap gap-4 my-10">
            {myAllStacks.map((stack, index) => (
              <div key={"stack" + index} className="flex items-center justify-center gap-2 rounded-lg p-4 text-card-foreground hover:text-muted-foreground transition-all duration-300">
                {stack.icon}
                {stack.label}
              </div>
            ))}
                      </div>

        </section>)
}

export default WhoCanIHelpYou