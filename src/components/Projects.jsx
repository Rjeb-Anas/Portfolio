import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { selected, others, presentations } from "../data/projects";
import { github } from "../data/profile";

function Project({ project, presentation = false }) {
  const { id, title, field, description, demo, tech, repo } = project;
  const Heading = presentation ? "h4" : "h3";
  const action = presentation ? "Voir le cours" : "Voir le projet";
  return (
    <article className="project">
      <a className={"preview " + id} href={demo} target="_blank" rel="noopener noreferrer"
        aria-label={"Ouvrir " + title} tabIndex={-1}>
        <div className="browser">
          <span className="browserTop" aria-hidden="true"><i/><i/><i/></span>
          <img width="1260" height="800" loading="lazy" alt={"Aperçu de " + title}
            src={import.meta.env.BASE_URL + "projets/view-" + id + ".png"}/>
        </div>
      </a>
      <div className="details">
        <span className="micro">{field}</span>
        <Heading>{title}</Heading>
        <p>{description}</p>
        <ul className="tags">{tech.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="projectLinks">
          <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={action + " " + title}>
            {action} <ArrowUpRight size={16}/>
          </a>
          <a href={github + "/" + repo} target="_blank" rel="noopener noreferrer" aria-label={"Code source de " + title}>
            <FaGithub size={17}/> Code source
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="sectionHead">
          <h2>Projets sélectionnés<span>.</span></h2>
          <a className="subLink" href={github} target="_blank" rel="noopener noreferrer">
            <FaGithub size={18}/> Mon GitHub <ArrowUpRight size={16}/>
          </a>
        </div>
        <div className="cards">
          {selected.map(item => <Project key={item.id} project={item}/>)}
        </div>
        <button className="othersToggle" aria-controls="more" aria-expanded={expanded} onClick={()=> setExpanded(!expanded)}>
          {expanded ? "Masquer les autres projets" : "Voir les " + others.length + " autres projets"}
          <ChevronDown size={17}/>
        </button>
        <div id="more" inert={!expanded}>
          <div className="otherRows">
            {others.map(item => (
              <a className="other" key={item.title} href={item.demo || github + "/" + item.repo} target="_blank" rel="noopener noreferrer">
                <h3>{item.title}</h3><p>{item.description}</p>
                <span>{item.demo ? "Voir le projet" : "Code source"} <ArrowUpRight size={16}/></span>
              </a>
            ))}
          </div>
        </div>
        <section id="presentations" aria-labelledby="presentations-title">
          <h3 id="presentations-title">Présentations interactives<span>.</span></h3>
          <div className="cards">
            {presentations.map(item => <Project key={item.id} project={item} presentation/>)}
          </div>
        </section>
      </div>
    </section>
  );
}
