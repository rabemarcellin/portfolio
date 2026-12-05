

import { Project } from '@/src/lib/api/type';
import { cn } from '@/src/lib/utils';
import { CgExternal } from "react-icons/cg";
import Link from 'next/link';


type Props = {
    project: Project;
}
const ProjectGridCard = ({ project }: Props) => {
    return (
        <div className="group w-48 h-[60vh] max-h-150 overflow-hidden bg-card rounded-xl hover:w-96 transition-width duration-300 relative">
            <section className="p-8">

                <h1 className="font-medium">{project.name}</h1>
                <p className="text-sm text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">{project.description}</p>
            </section>

            <div className={cn(
                "mt-6 ml-20 overflow-hidden h-full rounded-tl-2xl border border-border bg-background shadow-sm",
                "scale-60 translate-x-1/4 group-hover:scale-100 group-hover:translate-x-0 transition-transform duration-300",
                "group-hover:bg-foreground/90"
            )}>
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                    <span className="size-2.5 rounded-full bg-muted-foreground/40 shrink-0 " />
                    <span className="size-2.5 rounded-full bg-muted-foreground/40 shrink-0" />
                    <span className="size-2.5 rounded-full bg-muted-foreground/40 shrink-0" />
                </div>
                <div className="aspect-video bg-muted h-full">
                    {project.imagePreview && (
                        <img
                            src={project.imagePreview}
                            alt={project.name}
                            className="h-full w-full object-cover"
                        />
                    )}
                </div>
            </div>
            {
                (project.website || project.codeRepositoryLink) && (
<div className="absolute bottom-0 right-0 -translate-y-1/2 -translate-x-1/2 hidden group-hover:block">
                    <Link href={project.website ?? project.codeRepositoryLink ?? ''} target="_blank" className="w-10 h-10 bg-card rounded-full flex items-center justify-center cursor-pointer">
                        <CgExternal />
                    </Link>
                </div>
                )

            }
            
        </div>
    )
}

export default ProjectGridCard