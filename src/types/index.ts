export type Project = {
  slug: string;
  title: string;
  location: string;
  typology: 'Residential' | 'Commercial' | 'Public' | 'Interior' | 'Hospitality' | 'Landscape';
  year: string;
  status: string;
  collaborators?: string[];
  description: string;
  coverPath: string; // /images/projects/{slug}/cover--16x9.webp
  heroPath: string;  // /images/projects/{slug}/hero--16x9.webp
  gallery: string[]; // array of paths gallery-01, 02...
};
