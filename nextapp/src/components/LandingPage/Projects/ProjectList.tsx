"use client";

import useHorizontalScroll from "@/src/hooks/ui/useHorizontalScroll";
import { Project } from "@/src/lib/api/type";
import ProjectCard from "./ProjectCard";
import "./projects.module.css";


type Props = {
    projects: Project[];
}
const ProjectList = ({ projects }: Props) => {
    const { scrollXRef } = useHorizontalScroll(projects.length);
    return (
        <div className="project__dashboard__table">
            <div
                ref={scrollXRef}
                className="col-span-7 px-4 relative flex overflow-x-hidden no-scrollbar snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none' }}
            >
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="snap-center flex-shrink-0 flex justify-center px-4"
                    >
                        <ProjectCard
                            project={project}
                            index={index}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProjectList