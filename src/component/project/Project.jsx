import React, { useState } from "react";
import "./project.css";

const Project = () => {
  const [showProjects, setShowProjects] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Tic Tac Toe Game",
      description:
        "A fun two-player game built using React and Tailwind CSS with responsive design.",
      tech: "React, Tailwind CSS",
      image: "/image/tic.jpg",
      link: "https://tic-tac-toe-react-ali.vercel.app",
    },
    {
      id: 2,
      title: "CETPA Edu Website",
      description:
        "An educational website designed with React, Tailwind CSS, and icons for a modern look.",
      tech: "React, Tailwind CSS, Icons",
      image: "/image/cetpa.jpg",
      link: "https://cetpa-edu.vercel.app",
    },
    {
      id: 3,
      title: "Portfolio Website",
      description:
        "A personal portfolio website showcasing skills and projects with animations and transitions.",
      tech: "React, CSS",
      image: "/image/port.jpg",
      link: "https://alisayyed74-portfolio.vercel.app",
    },
    {
      id: 4,
      title: "Full-Stack CRUD Application",
      description:
        "A full-stack app built using React (frontend) and Spring Boot (backend) supporting CRUD operations.",
      tech: "React, Spring Boot, MySQL",
      image: "/image/stack.jpg",
      link: "https://github.com/alisayyed74/Full-Stack-Application",
    },
    {
      id: 5,
      title: "Money Manager System",
      description:
        "A financial tracker app to manage income and expenses with clean responsive UI.",
      tech: "React, Spring Boot, MySQL",
      image: "/image/money.jpg",
      link: "https://github.com/alisayyed74/money-manager",
    },
    {
      id: 6,
      title: "Employee Management System",
      description:
        "A web app to manage employee data with authentication and REST APIs.",
      tech: "React, Spring Boot, MySQL",
      image: "/image/employee.jpg",
      link: "https://github.com/alisayyed74/employee-management-system",
    },
    {
      id: 7,
      title: "Admin Dashboard",
      description:
        "A responsive admin dashboard with interactive charts, analytics, and user management features. It provides real-time insights and a clean UI for monitoring key metrics.",
      tech: "React, Tailwind CSS, Recharts",
      image: "/image/dash.jpg",
      link: "https://dashboard-react-dtgw.vercel.app",
    },
  ];

  return (
    <section className="project section" id="project">
      <h2 className="section__title">Projects</h2>
      <span className="section__subtitle">My Recent Work</span>

      {!showProjects ? (
        <div className="project__intro">
          <button
            className="project__open-btn"
            onClick={() => setShowProjects(true)}
          >
            Open
          </button>
        </div>
      ) : (
        <div className="project__container container grid">
          {projects.map(({ id, title, description, tech, image, link }) => (
            <div className="project__card" key={id}>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <img src={image} alt={title} className="project__img" />
              </a>
              <h3 className="project__title">{title}</h3>
              <p className="project__description">{description}</p>
              <p className="project__tech">
                <strong>Tech Stack:</strong> {tech}
              </p>
            </div>
          ))}

          <button
            className="project__close-btn"
            onClick={() => setShowProjects(false)}
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
};

export default Project;
