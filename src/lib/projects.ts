import { Project } from "@/types";
import whiskResidence from "@/content/projects/whisk-residence.json";
import minimalCommercial from "@/content/projects/minimal-commercial.json";
import urbanInterior from "@/content/projects/urban-interior.json";
import coastalRetreat from "@/content/projects/coastal-retreat.json";
import gardenPavilion from "@/content/projects/garden-pavilion.json";
import monolithTower from "@/content/projects/monolith-tower.json";
import heritageRestoration from "@/content/projects/heritage-restoration.json";

const projects: Project[] = [
    whiskResidence as Project,
    coastalRetreat as Project,
    minimalCommercial as Project,
    urbanInterior as Project,
    gardenPavilion as Project,
    monolithTower as Project,
    heritageRestoration as Project,
];

export async function getProjects(): Promise<Project[]> {
    return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
    return projects.find((p) => p.slug === slug);
}
