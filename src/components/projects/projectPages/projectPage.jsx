import { useParams, Link } from 'react-router-dom'
import projects from '../projectsData.js'
import './projectPage.css'

export default function ProjectPage() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if (!project) return <h2 className="not-found">Project not found</h2>

  return (
    <div className="project-page">

      <div className="project-hero">
        {project.image && <img src={project.image} alt={project.title} className="project-image" />}
        <div className="project-hero-text">
          <p className="project-label">Project</p>
          <h1 className="project-title">{project.title}</h1>
        </div>
      </div>

      <div className="project-body">

        <section className="project-section">
          <h2 className="section-heading">Overview</h2>
          <p className="project-description">{project.description}</p>
        </section>

        <section className="project-section">
          <h2 className="section-heading">Tech Stack</h2>
          <div className="tech-stack">
            {project.techStack.map(tech => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </section>

        <section className="project-section">
          <h2 className="section-heading">Links</h2>
          <div className="project-links">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noreferrer" className="project-btn">
                GitHub
              </a>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer" className="project-btn">
                Live Demo
              </a>
            )}
          </div>
        </section>

      </div>

      <Link to="/" className="back-link">← Back to Portfolio</Link>

    </div>
  )
}