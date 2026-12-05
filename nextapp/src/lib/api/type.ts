/**
 * Career
 */
export type Career = {
    duration: string;
    company: string;
    website: string;
    position: string;
    status: number;
    points: string;
}

/**
 * Code Demo
 */
export type CodeDemo = {
    id: number;
    title: string;
    icons: string[];
    illustration: string;
    code: string;
}

/**
 * Project
 */
export type Project = {
    id: number;
    name: string;
    description: string;
    status: number;
    website: string | null;
    imagePreview?: string;
    codeRepositoryLink?: string;
}