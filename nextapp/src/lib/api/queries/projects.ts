import { Project } from "@/src/lib/api/type"

export const getProjects = async (): Promise<Project[]> => {
    return [
        {
            id: 1,
            name: 'myAuxilium',
            description: "myauxilium-project-description",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            website: 'https://myauxilium.ai', // 
            imagePreview: "/images/landing-page/projects/myauxilium.png",
        },
        {
            id: 2,
            name: 'Twifone',
            description: "twifone-project-description",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            website: 'https://www.twifone.com', // 
            imagePreview: "/images/landing-page/projects/twifone.png",
        },
        {
            id: 3,
            name: 'mark[it]',
            description: "markit-project-description",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            website: 'https://markit-mg.netlify.app', // 
            imagePreview: "/images/landing-page/projects/markit.png",
        },
        {
            id: 4,
            name: 'Ny Anio',
            description: "nyanio-project-description",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            codeRepositoryLink: 'https://github.com/rabemarcellin/ny-anio',
            website: 'http://nyanio.netlify.app', // 
            imagePreview: "/images/landing-page/projects/ny-anio.png",
        },
        {
            id: 5,
            name: 'Archive Bot',
            description: "archivebot-project-description", 
            status: 4, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            codeRepositoryLink: 'https://github.com/rabemarcellin/archive-bot',
            website: null, // 
        },
        {
            id: 6,
            name: 'Tanakhael',
            description: "tanakhael-project-description", 
            status: 5, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            codeRepositoryLink: 'https://github.com/rabemarcellin/Tanakhael',
            website: null, // 
        },
    ]
}