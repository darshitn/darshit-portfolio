import SectionHeading from "../components/SectionHeading";
import ProjectBlock from "../sections/ProjectBlock";
import { projects } from "../data/projects";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-28 py-28 md:py-40">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          index="01"
          label="Selected work"
          title={<>Four builds that taught me the most.</>}
          intro="Grounded multi-agent RAG, 2D simulation game loops, cost-aware payment recovery, and server-authoritative multiplayer chess. Open a build log or jump to the source code."
        />
        <div className="flex flex-col gap-24 md:gap-32">
          {projects.map((project, i) => (
            <ProjectBlock key={project.id} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
