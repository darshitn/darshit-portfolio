import { stackCopy, technologies, type TechId } from "../data/stack";
import { Icon } from "./ProfileArt";
import { selectedWork } from "../data/projects";

const marks = import.meta.glob<string>([
  "../assets/tech/*.svg", "!../assets/tech/express.svg", "!../assets/tech/visual-studio-code.svg",
], { eager: true, query: "?url", import: "default" });

export function TechMark({ id }: { id: TechId }) {
  return <>
    {id === "reading" ? <Icon name="book" /> :
      id === "debugging" ? <Icon name="search" /> :
      id === "testing" ? <Icon name="test" /> :
      <img className={"mark mark-" + id} src={marks["../assets/tech/" + id + ".svg"]} width="36" height="36" alt="" />}
    {technologies[id][0]}
  </>;
}

export function TechStack({ selected, select }: { selected: TechId; select: (id: TechId) => void }) {
  const learning = stackCopy.groups.some(group => "learning" in group && group.ids.some(id => selected === id));
  const examples = selectedWork.filter(project => project.tools.some(tool => tool === selected));
  return <section id="stack" tabIndex={-1} className="stack-panel" aria-labelledby="stack-heading">
    <div className="stack-intro">
      <h2 id="stack-heading">{stackCopy.title}</h2>
      <p>{stackCopy.hint}</p>
      <div className="tech-note" aria-live="polite" aria-atomic="true" id="tech-note">
        <div key={selected}>
          <span>{learning ? stackCopy.learning : stackCopy.used}</span>
          <h3><TechMark id={selected} /></h3>
          <p>{technologies[selected][1]}</p>
          {examples.length > 0 && <div className="stack-examples">
            {examples.map(project => <a key={project.id} href={"#" + project.id + "-case-study"}>
              {project.name}<Icon name="arrow" />
            </a>)}
          </div>}
        </div>
      </div>
    </div>
    <div className="stack-groups">
      {stackCopy.groups.map(({title, ids}) =>
        <div key={title} className="tech-group" role="group" aria-label={title}>
          <h3>{title}</h3>
          <div className="tech-keys">
            {ids.map(id =>
              <button type="button" key={id} aria-controls="tech-note" aria-pressed={selected === id}
                onClick={() => select(id)}><TechMark id={id} /></button>
            )}
          </div>
        </div>
      )}
    </div>
  </section>;
}
