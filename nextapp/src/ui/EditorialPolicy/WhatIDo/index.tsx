import Image from "next/image";

const WhatIDo = () => {
    const promise = {
        kicker: "RABE Marcellin · Développeur full stack · 📍 Madagascar",
        match:
            "Vous êtes au bon endroit si vous cherchez quelqu’un pour prendre une interface déjà en place et la faire avancer.",
        sentence:
            "J’aide les entreprises et les particuliers à concevoir leur plateforme web et à automatiser leurs tâches.",
        how: "Je travaille dans le cadre déjà là : React et TypeScript sur l’écran, branchés sur l’API et le rythme de l’équipe.",
    };

    const projectsAsLogo = [
        {
            name: "myAuxilium",
            logo: "/images/landing-page/projects/logo/myAuxilium.png",
        },
        {
            name: "Twisales",
            logo: "/images/landing-page/projects/logo/Twifone.png",
        },
        {
            name: 'MR SPOT',
            logo: "/images/landing-page/projects/logo/MRSPOT_dark.png",
        }
    ]


    return (
        <section>
             <div className="flex flex-col gap-2 text-muted-foreground sm:flex-row sm:items-center sm:divide-x sm:[&_h2]:px-4">
                        <h2 className="text-xl sm:text-2xl">+2 ans d'experience</h2>
                        <h2 className="text-xl sm:text-2xl">3 projets en production</h2>
                    </div>
                    <div className="flex items-center">
                    {projectsAsLogo.map((project) => (
                        <div key={project.name}>
                            <Image
                                src={project.logo}
                                width={100}
                                height={100}
                                alt={project.name}
                                className="w-full grayscale brightness-0 opacity-85 dark:invert"
                            />
                        </div>
                    ))}
                </div>
            <h1 className="mb-8 text-3xl leading-tight font-medium md:text-5xl">
                {promise.sentence}
            </h1>
            <a
                href="#contact"
                className="inline-flex rounded-md bg-foreground px-4 py-2.5 font-mono text-sm text-background"
            >
                Me contacter
            </a>
                

                   
                  


            <div>
                <div className="w-full max-w-4xl mx-auto 2xl:relative flex justify-center">
                    <Image
                        src="/images/landing-page/hero/user-profile.png"
                        width={1200}
                        height={1500}
                        alt=""
                        className="w-full h-full object-cover [mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)]"
                    />
                </div>
            </div>
            <p className="mt-8 font-mono text-sm text-muted-foreground text-center">{promise.kicker}</p>
        </section>)
}

export default WhatIDo