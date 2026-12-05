
import SmoothLink from "@/src/components/ui/link/SmoothLink/SmoothLink";
import { getProjects } from "@/src/lib/api/queries/projects";
import ProjectList from "./ProjectList";
import "./projects.module.css";
import ProjectGridList from "./ProjectGridList";

const Projects = async () => {
    const projects = await getProjects();

    return (
        <SmoothLink id="project" className="py-4 md:py-8 dark:bg-background overflow-hidden">
            <>
            <h6 className="title font-medium! font-title text-2xl! md:title--center mb-4! md:mb-8! mx-auto max-w-5xl">
                {"project-title"}
            </h6>

            <div className="max-w-5xl mx-auto px-4">
                <ProjectGridList projects={projects} />
            </div>

            
            </>
        </SmoothLink>
    );
};

export default Projects;