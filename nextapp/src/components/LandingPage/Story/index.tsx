import ContactUs from "@/src/components/LandingPage/ContactUs";
import {
  contact,
  facts,
  now,
  offers,
  promise,
  proofs,
} from "@/src/lib/editorialPolicy/story";
import { CV_PATH } from "@/src/lib/constants";

function Prompt({ command }: { command: string }) {
  return (
    <p className="font-mono text-sm">
      <span className="text-success">marcellin</span>
      <span className="text-muted-foreground">@portfolio</span>
      <span className="text-info">:~/portfolio</span>
      <span className="text-muted-foreground">$ </span>
      <span>{command}</span>
    </p>
  );
}

function Tokens({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="font-mono text-sm text-success">
          {item}
        </li>
      ))}
    </ul>
  );
}

const Story = () => {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-8">
      <section id="promesse" className="scroll-mt-24 pt-16 pb-16 md:pt-24">
        <Prompt command="cat promesse" />
        <p className="mt-8 font-mono text-sm text-muted-foreground">{promise.kicker}</p>
        <h1 className="mt-6 text-4xl leading-tight font-medium md:text-5xl">
          {promise.sentence}
        </h1>
        <p className="mt-8 text-lg leading-relaxed">{promise.how}</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{promise.match}</p>
        <a
          href="#contact"
          className="mt-10 inline-flex rounded-md bg-foreground px-4 py-2.5 font-mono text-sm text-background"
        >
          $ contacter
        </a>
      </section>

      <section id="profil" className="scroll-mt-24 py-16">
        <Prompt command="cat profil" />
        <h2 className="mt-8 text-2xl font-medium">Qui je suis</h2>
        <div className="mt-8 grid gap-8">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-2 md:grid-cols-[7rem_1fr]">
              <p className="font-mono text-sm text-success">{fact.label}</p>
              <p className="leading-relaxed text-muted-foreground">{fact.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="preuves" className="scroll-mt-24 py-16">
        <Prompt command="ls preuves" />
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
      </section>

      {proofs.map((proof) => (
        <article key={proof.id} id={proof.id} className="scroll-mt-24 py-16">
          <Prompt command={`cat preuves/${proof.id}`} />
          <p className="mt-8 font-mono text-sm text-muted-foreground">
            {proof.index} · {proof.where} · {proof.when}
          </p>
          <h2 className="mt-3 text-3xl font-medium md:text-4xl">{proof.name}</h2>
          <div className="mt-10 grid gap-8">
            <div>
              <h3 className="font-mono text-sm text-success">cadre</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{proof.context}</p>
            </div>
            <div>
              <h3 className="font-mono text-sm text-success">prise</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{proof.contribution}</p>
            </div>
            <div>
              <h3 className="font-mono text-sm text-success">adaptation</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{proof.method}</p>
            </div>
          </div>
          <Tokens items={proof.skills} />
          {proof.href && (
            <a
              href={proof.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block font-mono text-sm text-info underline underline-offset-4"
            >
              {proof.linkLabel ?? "Voir le site"}
            </a>
          )}
        </article>
      ))}

      <section id="maintenant" className="scroll-mt-24 py-16">
        <Prompt command="pwd" />
        <h2 className="mt-8 text-2xl font-medium">Maintenant</h2>
        <p className="mt-4 font-mono text-sm text-muted-foreground">
          {now.where} · {now.when}
        </p>
        <div className="mt-10 grid gap-8">
          <div>
            <h3 className="font-mono text-sm text-success">cadre</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{now.context}</p>
          </div>
          <div>
            <h3 className="font-mono text-sm text-success">prise</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{now.contribution}</p>
          </div>
          <div>
            <h3 className="font-mono text-sm text-success">en équipe</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{now.method}</p>
          </div>
          <div>
            <h3 className="font-mono text-sm text-success">seul</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{now.solo}</p>
          </div>
        </div>
        <Tokens items={now.skills} />
      </section>

      <section id="services" className="scroll-mt-24 py-16">
        <Prompt command="help" />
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
      </section>

      <section id="contact" className="scroll-mt-24 py-16">
        <Prompt command="mail" />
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
      </section>
    </main>
  );
};

export default Story;
