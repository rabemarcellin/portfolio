import { Career } from "../type";

export type CareerTimelineYear = {
    name: string;
    color: string;
    index: number;
}

export type PlacedCareer = {
    career: Career;
    startYear: number;
    endYear: number;
    lane: number;
    rowStart: number;
    rowEnd: number;
    ongoing: boolean;
}

export const getCareers = async (): Promise<Career[]> => {
    return [
    
        {
            duration: "Mai 2024 - Présent",
            company: "Constellation Group",
            website: "https://constellation-group.co",
            position: "Développeur React/Typescript",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
                `- Chargé de la maintenance et de l’implémentation de nouvelles fonctionnalités sur la partie UI de myAuxilium avec React, TypeScript et Redux. Une plateforme permettant de travailler en équipe ou individuellement avec des agents IA sur des documents.
                - Contribution au développement de la plateforme Twisales, une application de centre d’appels VoIP développée avec Node.js.
                `
            ),
        },
        {
            duration: "Juin 2025 - Juillet 2025",
            company: "Connekiteo AI",
            website: "https://connekiteo.ai",
            position: "Développeur React/FastAPI",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
                `- Développement d’une plateforme de boost de publicité avec React.js et un backend FastAPI.
                `
            ),
        },
        {
            duration: "Mars 2024 - Mai 2024",
            company: "Dimension",
            website: "#",
            position: "Développeur Full stack [Stage/Période d'essai]",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
                `- Chargé de la création du système RAG, de la conception de son architecture à son développement, en utilisant LangChain avec Python et LangFlow.
                - Création d’une application entièrement no-code avec Bubble (UI) et Xano (API), intégrant un bot Messenger développé avec Python et Ampalibe.
                `
            ),
        },
        {
            duration: "2023 [2 mois]",
            company: "LCOM",
            website: "https://lcom-corp.com",
            position: "Développeur React [Consultant]",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
                `- Chargé du développement d’une plateforme web sécurisée avec React et Redux, alimentée par une API Laravel, en étroite collaboration avec le chef de projet et l’équipe backend.
                `
            ),
        },
        {
            duration: "2022",
            company: "Iteam-$",
            website: "https://www.facebook.com/iTeam.Community-100083660835154/",
            position: "Membre",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
                `**Thème :** Challenger les applications de transfert existantes (ex. : Xender).
                Développement d’une solution logicielle permettant de transférer des fichiers et de les récupérer sur différentes plateformes : Facebook Messenger, application mobile ou site web.
                **Mission :** Gestion de l’upload et du téléchargement des fichiers.
                `
            ),  
        },
        {
            duration: "2022 [3 mois]",
            company: "IT Builder",
            website: "https://www.linkedin.com/company/itbmx",
            position: "Alternant Intégrateur web",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
                "Creation d’interface UI conforme à la maquette dans un projet Symphony."
            ),
        },
        {
            duration: "2021 - Présent",
            company: "ESTI",
            website: "https://esti.mg",
            position: "Etude en Intégration et Développement d'Application.",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
              "En cours d’obtention du diplôme de Licence."
            ),
        },
        {
            duration: "Octobre 2020 - Décembre 2020",
            company: "Univers Informatique",
            website: "https://www.facebook.com/profile.php?id=100082991029410",
            position: "Stage de découverte",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
                `- Effectuer un stage de découverte au sein du centre de formation en informatique et gestion Univers Informatique, avec un suivi de cours en algorithmique.
                - En tant qu’aide-formateur, accompagner des élèves en informatique bureautique et en programmation de sites web statiques avec HTML/CSS.` 
            ),
        },
        {
            duration: "2020",
            company: "Programme SESAME",
            website: "https://programme-sesame.mg",
            position: "Boursier",
            status: 6, // according to software life cycle index, see: src/datas/software-life-cycle.data.js,
            points: (
               "Bénéficiaire d’un accompagnement socio-éducatif et professionnel par le Programme SESAME : année préparatoire après l’obtention du baccalauréat, hébergement dans un foyer proche de l’établissement d’enseignement supérieur et financement des frais d’études universitaires."
            ),
        },
    ];
}

const TIMELINE_END_YEAR = 2026;

export const getYearsCoveredByCareer = (duration: string): number[] => {
    const found = [...duration.matchAll(/\d{4}/g)].map((match) => Number(match[0]));
    if (found.length === 0) return [];

    const start = Math.min(...found);
    const isOngoing = /pr[ée]sent/i.test(duration);
    const end = isOngoing ? TIMELINE_END_YEAR : Math.max(...found);
    const years: number[] = [];

    for (let year = start; year <= end; year += 1) {
        years.push(year);
    }

    return years;
};

export const placeCareersOnTimeline = (careers: Career[], yearNames: string[]): PlacedCareer[] => {
    const rowOfYear = new Map(yearNames.map((name, index) => [Number(name), index + 1]));

    const placed = careers.flatMap((career) => {
        const covered = getYearsCoveredByCareer(career.duration).filter((year) => rowOfYear.has(year));
        if (covered.length === 0) return [];

        const startYear = Math.min(...covered);
        const endYear = Math.max(...covered);

        return [{
            career,
            startYear,
            endYear,
            lane: 0,
            rowStart: rowOfYear.get(endYear) ?? 1,
            rowEnd: rowOfYear.get(startYear) ?? 1,
            ongoing: /pr[ée]sent/i.test(career.duration),
        }];
    });

    placed.sort((a, b) => a.rowStart - b.rowStart || b.rowEnd - a.rowEnd);

    const laneRowEnd: number[] = [];
    for (const span of placed) {
        const freeLane = laneRowEnd.findIndex((rowEnd) => rowEnd < span.rowStart);
        if (freeLane === -1) {
            span.lane = laneRowEnd.length;
            laneRowEnd.push(span.rowEnd);
        } else {
            span.lane = freeLane;
            laneRowEnd[freeLane] = span.rowEnd;
        }
    }

    return placed;
};

export const getCareerTimelineYears = async () => {
    
    const returnDescents = (years: CareerTimelineYear[]) => {
        return years.sort((a, b) => b.index - a.index);
    }

    return returnDescents([
        {
            name: "2020",
            color: "var(--color-chart-1)",
            index: 1,
        },
        {
            name: "2021",
            color: "var(--color-chart-2)",
            index: 2,
        },
        {
            name: "2022", //"lifecycle-feed-design",
            color: "var(--color-chart-3)",
            index: 3,
    
        },
        {
            name: "2023", //"lifecycle-feed-development",
            color: "var(--color-chart-4)",
            index: 4,
    
        },
        {
            name: "2024", //"lifecycle-feed-test",
            color: "var(--color-chart-5)",
            index: 5,
    
        },
        {
            name: "2025", //"lifecycle-feed-deployment",
            color: "var(--color-chart-6)",
            index: 6,
    
        },
        {
            name: "2026", //"lifecycle-feed-maintenance",
            color: "var(--color-chart-7)",
            index: 7
    
        },
    ]);
}