import SectionTitle from "@/components/SectionTitle";
import ProjectList from "@/components/ProjectList";

export const metadata = {
  title: "Projects | Soraya Bacolodan",
  description: "A collection of Soraya's academic and personal projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <SectionTitle
        title="Projects"
        subtitle="Filter by category or search by title."
      />
      <ProjectList />
    </>
  );
}
