import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Maximize2, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { selected, others, presentations } from "../data/projects";
import { github } from "../data/profile";

function ProjectLinks({ project, presentation }) {
  const action = presentation ? "Voir le cours" : "Voir le projet";
  return (
    <div className="projectLinks">
      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={action + " " + project.title}>
        {action} <ArrowUpRight size={16}/>
      </a>
      <a href={github + "/" + project.repo} target="_blank" rel="noopener noreferrer" aria-label={"Code source de " + project.title}>
        <FaGithub size={17}/> Code source
      </a>
    </div>
  );
}

function Project({ project, presentation = false }) {
  const { id, title, field, description, tech } = project;
  const Heading = presentation ? "h4" : "h3";
  const popup = useRef(null);
  const image = import.meta.env.BASE_URL + "projets/view-" + id + ".png";
  return (
    <article className="project" id={"projet-" + id}>
      <button className={"preview " + id} aria-haspopup="dialog" aria-label={"Agrandir l’aperçu de " + title}
        onClick={() => popup.current.showModal()}>
        <span className="browser">
          <img width="1260" height="800" loading="lazy" alt="" src={image}/>
        </span>
        <span className="expand"><Maximize2 size={16}/></span>
      </button>
      <div className="details">
        <span className="micro">{field}</span>
        <Heading>{title}</Heading>
        <p>{description}</p>
        <ul className="tags">{tech.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <ProjectLinks project={project} presentation={presentation}/>
      </div>
      <dialog ref={popup} aria-label={title} onClick={event => {
        if (event.target === popup.current) popup.current.close();
      }}>
        <div className="dialogHead">
          <strong>{title}</strong>
          <button onClick={() => popup.current.close()} aria-label="Fermer l’aperçu"><X size={20}/></button>
        </div>
        <img src={image} loading="lazy" alt={"Aperçu de " + title}/>
        <ProjectLinks project={project} presentation={presentation}/>
      </dialog>
    </article>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState(() => window.location.hash === "#more");
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="sectionHead">
          <h2>Projets <em>sélectionnés</em><span>.</span></h2>
          <a className="subLink" href={github + "?tab=repositories"} target="_blank" rel="noopener noreferrer">
            <FaGithub size={18}/> Tout voir sur GitHub <ArrowUpRight size={16}/>
          </a>
        </div>
        <div className="cards">
          {selected.map(item => <Project key={item.id} project={item}/>)}
        </div>
        <button className="othersToggle" aria-controls="more" aria-expanded={expanded} onClick={()=> setExpanded(!expanded)}>
          {expanded ? "Masquer les autres projets" : "Voir les " + others.length + " autres projets"}
          <ChevronDown size={17}/>
        </button>
        <div id="more" hidden={!expanded}>
          {others.map(item => (
            <a className="other" key={item.title} href={item.demo || github + "/" + item.repo} target="_blank" rel="noopener noreferrer">
              <h3>{item.title}</h3><p>{item.description}</p>
              <span>{item.demo ? "Voir le projet" : "Code source"} <ArrowUpRight size={16}/></span>
            </a>
          ))}
        </div>
        <section id="presentations" aria-labelledby="presentations-title">
          <h3 id="presentations-title">Cours <em>interactifs</em><span>.</span></h3>
          <div className="cards">
            {presentations.map(item => <Project key={item.id} project={item} presentation/>)}
          </div>
        </section>
      </div>
    </section>
  );
}
