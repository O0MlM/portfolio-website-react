import React from "react";
import "./Projects.css";

/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} description
 * @property {string[]} tech
 * @property {string} image
 * @property {string} github
 * @property {string} demo
 */

export default function ProjectCard({ project }) {
  const { title, description, tech = [], image, github, demo } = project;

  return (
    <article className="project-card" tabIndex="0" aria-label={`Project: ${title}`}>
      <div className="project-thumb">
        <img src={image} alt={`${title} preview`} loading="lazy" />
      </div>

      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>

        {tech.length > 0 && (
          <ul className="project-tech" aria-label="technologies used">
            {tech.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        )}

        <div className="project-actions">
          {demo && (
            <a
              className="btn"
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${title}`}
            >
              Live Demo
            </a>
          )}
          {github && (
            <a
              className="btn btn-secondary"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open GitHub of ${title}`}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
