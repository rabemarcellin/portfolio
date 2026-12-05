import { HiExternalLink } from 'react-icons/hi';
import { Project } from '@/src/lib/api/type';
import "./projects.module.css";

type Props = {
    index: number;
    project: Project;
}
const ProjectCard = ({ project }: Props) => {
    return (
        <div

            key={project.name}
            className="project__card">
            <div className="bg-frame p-1 relative min-h-[272px] min-w-[576px]">
                 {
                    project.imagePreview && (
                        <img src={project.imagePreview} alt={project.name} className="w-[576px] h-full object-cover rounded-xl" />

                    )
                 }
                {
                        <div className="absolute bottom-0 left-0 w-fit p-2 flex items-end mx-auto translate-x-[24px] md:-translate-x-[75px]">
                            <div className="text-foreground backdrop-blur-xl bg-glass rounded-xl p-4 ">
                            <h1 className="text-xl! font-bold">{project.name}</h1>
                                <div className="project__card__description">{project.description}</div>

                                <a href={project.website || project.codeRepositoryLink} target="_blank" className="flex justify-en h-fit text-nowrap">
                                    <div className="font-semiboldw-fit p-2 my-4 text-center shadow rounded-xl flex gap-2 items-center hover:translate-x-1 hover:-translate-y-1 transition-all duration-300 ease-in-out bg-glass justify-end">
                                        Aller voir
                                        <HiExternalLink />
                                    </div>
                                </a>
                            </div>

                        </div>
                   
                }

            </div>

        </div>)
}

export default ProjectCard 