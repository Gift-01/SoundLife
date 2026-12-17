import { Section, SectionHeading } from "@/components/layout/Section";
import { TextLink } from "@/components/layout/TextLink";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { projects } from "@/data/portfolio";

export function FeaturedProjects() {
  return (
    <Section labelledBy="projects-heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="projects-heading" title="Listen to the work" />
        <TextLink href="/portfolio">View all works</TextLink>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
      </ul>
    </Section>
  );
}
