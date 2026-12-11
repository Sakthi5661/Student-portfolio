
import React from "react";

function Projects() {

  const projects = [
    {
      title: "Employee Management System",
      description:
        "A Python-based application to add, view, search, update and delete employee records with SQL Server database connectivity.",
      technologies: "Python, SQL Server",
      github: "https://github.com/"
    },
    {
      title: "Employee Management Dashboard",
      description:
        "A responsive employee management dashboard with employee details, navigation, search and employee form features.",
      technologies: "HTML, CSS, JavaScript, React JS",
      github: "https://github.com/"
    },
    {
      title: "Audio Deepfake Detection System",
      description:
        "A final year project that detects whether an uploaded audio or voice recording is human-generated or AI-generated using deepfake detection techniques.",
      technologies: "Python, Machine Learning, Audio Processing",
      github: "https://github.com/"
    }
  ];

  return (
    <section id="projects" className="section">

      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <p className="project-tech">
              <strong>Technologies:</strong>{" "}
              {project.technologies}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
