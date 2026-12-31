import ProjectDetail from '@/features/projectDetail/ProjectDetail';
import { getAllProjectSlugs } from '@/data/projects';

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export default function ProjectDetailPage({ params }) {
  return <ProjectDetail slug={params?.slug} />;
}
