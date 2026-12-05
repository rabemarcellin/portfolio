import { getCareers, getCareerTimelineYears } from "@/src/lib/api/queries/career";
import CareerTimeline from "./CareerTimeline";
import SmoothLink from "@/src/components/ui/link/SmoothLink/SmoothLink";


const Career = async () => {
    const careers = await getCareers();
    const careerTimelineYears = await getCareerTimelineYears();
    return (
        <SmoothLink id="parcours" className='py-4 md:py-8'>

            <div className=" px-4">
                {/* <div className='h-fit mx-auto max-w-5xl mb-20 md:mb-0 flex justify-center items-center'>
                    <div className='w-full'>
                        {\/* <h2 className='text-sm lg:text-base italic my-4 underline text-muted-foreground font-light' >A propos de moi</h2> *\/}
                        <p className='text-xl lg:text-3xl leading-relaxed'>
                            Je suis un développeur full stack passionné et qui baigne dans le développement d'application web. <br />
                            <span className='text-base lg:text-lg text-muted-foreground'>Situé à Antananarivo, Madagascar. 🇲🇬</span>
                        </p>
                    </div>
                </div> */}
                <h6 className="title font-medium! font-title text-2xl! md:title--center mb-4! md:mb-8! max-w-5xl mx-auto">{"parcours-title"}</h6>
                <div className="relative w-full overflow-x-auto rounded-2xl bg-card px-4 py-2 shadow-lg">
                    <CareerTimeline careers={careers} years={careerTimelineYears} />
                </div>
            </div>
        </SmoothLink>

    );
}

export default Career;