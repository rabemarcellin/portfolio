import ContactUs from "@/src/components/LandingPage/ContactUs"
import { CV_PATH } from "@/src/lib/constants";

const command = "mail"
const contact = {
    title: "Si ce profil correspond à ce que vous cherchez maintenant, je suis disponible.",
    note: "Écrivez-moi le produit, le cadre, et ce que vous attendez de l’interface.",
  };

const ContactMe = () => {
    return (
        <section id="contact" className="scroll-mt-24 py-16">
            <div className="mt-8 grid gap-12 md:grid-cols-2">
                <div>
                    <h2 className="text-3xl font-medium leading-tight">{contact.title}</h2>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{contact.note}</p>
                    <ul className="mt-8 grid gap-3 font-mono text-sm">
                        <li>
                            <a href="mailto:marcellinr.rabe@gmail.com" className="text-info underline underline-offset-4">
                                marcellinr.rabe@gmail.com
                            </a>
                        </li>
                        <li>+261 38 77 051 95</li>
                        <li>
                            <a
                                href="https://www.linkedin.com/in/marcellinrabedev/"
                                target="_blank"
                                rel="noreferrer"
                                className="text-info underline underline-offset-4"
                            >
                                LinkedIn
                            </a>
                        </li>
                        <li>
                            <a href={CV_PATH} target="_blank" className="text-info underline underline-offset-4">
                                Télécharger mon CV
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="rounded-md border border-surface-border bg-card">
                    <ContactUs />
                </div>
            </div>
            <p className="mt-16 font-mono text-sm text-muted-foreground">
                # Copyright © 2023-26 RABE Marcellin.
            </p>
        </section>)
}

export default ContactMe