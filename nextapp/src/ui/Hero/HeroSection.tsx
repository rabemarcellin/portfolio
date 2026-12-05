import { cache } from "react";
import { ReactSVG } from "react-svg";
import Image from "next/image";
import SmoothLink from "@/src/components/ui/link/SmoothLink/SmoothLink";
import { getPrincipalLanguages } from "@/src/lib/api/queries/hero";
import TypingText from "@/src/ui/components/custom/TypingText";
import { getAllStacks } from "@/src/lib/api/queries/skills";

const getCachedPrincipalLanguages = cache(async () => await getPrincipalLanguages());

const HeroSection = async () => {
    const languages = await getCachedPrincipalLanguages();
    const myAllStacks = await getAllStacks();

    return (
        <div className="bg-background relative h-screen 2xl:h-auto flex flex-col">
            <div className="pt-8 flex-none inset-x-0 z-10 text-center  relative bg-">
                <div className="min-h-40 text-muted-foreground">
                    Vous avez trouvez le bonne endroit si c'est pour
                    </div>
                <div className="min-h-24 py-4 absolute w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <TypingText
                        texts={languages}
                        className="font-text text-6xl"
                        omitDeletionAnimation
                        cursor={false}
                    />

                </div>
            </div>

            <div className="w-full max-w-7xl mx-auto px-4 relative h-full flex-auto">

                <SmoothLink id="profile">
                    <div>
                        <div className="w-full max-w-5xl mx-auto absolute 2xl:relative bottom-0 left-0 right-0 flex justify-center">
                            <Image src={"/images/landing-page/hero/user-profile.png"} width={1200} height={1500}
                                alt=""
                                className="w-full h-full object-cover [mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)]"
                            />
                        </div>
                        <div className="text-center my-8">
                            <div className="text-lg font-medium">RABE Marcellin</div>
                            <div className="mb-4">Développeur Full Stack</div>
                            <div className="text-sm text-muted-foreground">J'aide les entreprises à créer des solutions web sur mesure pour leur permettre de gagner en efficacité et de se concentrer sur leur core business.</div>
                        </div>
                    </div>
                </SmoothLink>
            </div>

            <div className="flex-none bg-background p-4">
                <div className="flex justify-center gap-16 bg-background overflow-x-hidden">
                    {myAllStacks.map((stack, index) => (
                        <div key={"stack" + index} className="flex flex-none items-center justify-center gap-2 rounded-lg p-4 text-card-foreground transition-all duration-300">
                            {stack.icon}
                            {stack.label}
                        </div>
                    ))}
                </div>

            </div>


        </div>

    );
};
export default HeroSection;
