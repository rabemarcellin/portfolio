
import SmoothLink from "@/src/components/ui/link/SmoothLink/SmoothLink";
import { getAllStacks, getCodeDemos, getTopSkills } from "@/src/lib/api/queries/skills";
import DemoCarousel from "./DemoCarousel";
import "./skills.module.css";



 const Skills = async () => {
  const codeDemos = await getCodeDemos();
  const myTopSkills = await getTopSkills();
  const myAllStacks = await getAllStacks();


  return (
    <SmoothLink id="skills" className="bg-muted pb-10">
      <div>
        <div  className="max-w-5xl mx-auto px-4">
        <h6 className=" my-4! font-medium font-title mb-2 text-2xl! md:my-8">{"skill-title" }</h6>
        <div className="grid md:grid-cols-2 gap-2">
          {myTopSkills.map((topSkill, index) => (
            <div key={"top-skill" + index} className="language__item col-span-1">
            <div className="flex gap-2">
              {topSkill.label.map((label, index) => (
                <span key={"top-skill-label" + index} className="bg-primary text-primary-foreground w-fit rounded-lg px-2 py-1 text-sm mb-4">{label}</span>
              ))}
          </div>

          <div className="font-medium text-2xl mb-4 break-normal font-title">
            <span className="text-primary mr-2">{"->"}</span>
            {topSkill.title}</div>
          <div className="border-b border-muted w-fit mb-4">
          <h4 className="ml-2 text-muted">{topSkill.metadata}</h4>
          </div>
          <div className="language__item__details">
            <ul className="list-disc list-inside">
              {topSkill.details.map((detail, index) => (
                <li key={"top-skill-detail" + index} className="mb-2">{detail}</li>
              ))}
              
            </ul>
          </div>
          </div>
          ))}
        
        </div>

        <div className="my-10">
          <div className="p-4 rounded-lg flex flex-wrap gap-4 my-10">
            {myAllStacks.map((stack, index) => (
              <div key={"stack" + index} className="flex items-center justify-center gap-2 rounded-lg p-4 shadow-lg bg-card text-card-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                {stack.icon}
                {stack.label}
              </div>
            ))}
          </div>

        </div>
        
          <div>
          {/*  <ul className="">
              <ResponsiveMasonry columnsCountBreakPoints={{320: 1, 576: 2, 768: 3}}>       
                <Masonry>
                  {techs.map(tech => (
                    <li key={`tech-${tech.mainTech}`} className="language__item">
                      <div className="flex gap-4 items-center">
                        <div className="">
                          <ShowIcon name={tech.icon} className={`p-2 shadow-sm ${tech.colorAsClass}`} />
                        </div>
                        <div className="font-bold text-xl">
                          {tech.mainTech}
                        </div>
                      </div>
                      
                      {tech.details && (
                        <p className="language__item__details">
                            {t(tech.details)}
                        </p>
                      )}
                    </li>
                  ))}
                </Masonry>
              </ResponsiveMasonry>
              
            </ul> */}
          </div>
        </div>
      
        <DemoCarousel codeDemos={codeDemos} />
      </div>
    </SmoothLink>
  );
}
export default Skills;
