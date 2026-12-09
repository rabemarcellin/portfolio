import { getAllStacks } from "@/src/lib/api/queries/skills";

const offers = [
    {
        title: "Site vitrine sur mesure",
        text: "Un site qui présente clairement ton activité et convertit tes visiteurs en clients. Design soigné, rapide, et facile à faire évoluer, comme sur myAuxilium.",
    },
    {
        title: "Plateforme web",
        text: "Un produit web complet, de l'interface à l'API, pensé pour être utilisé au quotidien. Idéal pour lancer un outil métier sans se perdre, comme sur la mission Connekiteo.",
    },
    {
        title: "Bot Messenger / WhatsApp",
        text: "Un bot qui répond à tes clients instantanément, sur Messenger et WhatsApp, avec tes vrais prix et ton vrai stock depuis ton fichier Excel / Google Sheets. Tu ne rates plus aucune discussion, le bot vend à ta place.",
    },
    {
        title: "Intégrer l'IA dans ton projet",
        text: "Une IA utile, pas décorative : un assistant qui répond avec tes propres documents, un RAG, ou un bot qui connaît ton activité. L'IA au service de ton business, comme pendant la période chez Dimension.",
    },
    {
        title: "Automatisation de tâches",
        text: "Moins de tâches répétitives, plus de temps pour vendre. Je connecte tes outils entre eux pour que les infos circulent seules : commandes, messages, fichiers, relances.",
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