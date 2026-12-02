import React, { useState, useEffect } from 'react';
import './ProjectShowcase.css';

function hasUrl(url) {
  return Boolean(url) && url !== '#';
}

const ProjectShowcase = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const positions = [
    { top: '10%', left: '5%' },
    { top: '35%', left: '30%' },
    { top: '15%', left: '65%' },
    { top: '60%', left: '70%' },
    { top: '65%', left: '10%' },
    { top: '90%', right: '5%' },
    { top: '85%', left: '40%' },
  ];

  const projects = [
    {
      id: 1,
      number: '01',
      title: 'Connect 4 with AI',
      category: 'GAME / C',
      subtitle: 'Minimax AI, four difficulty levels',
      description:
        'Connect 4 in C with SDL for graphics and POSIX threads. Four AI difficulty levels, up to a Minimax Expert mode. Split into 7 modules and built with CMake.',
      tech: ['C', 'SDL', 'POSIX threads', 'CMake'],
      codeUrl: 'https://github.com/salomeshioshvili/connect-four',
      demoUrl: '',
      position: positions[0],
    },
    {
      id: 2,
      number: '02',
      title: 'SmartBells',
      category: 'AI / WEB',
      subtitle: 'AI fitness platform',
      // TODO: FILL IN what I built for SmartBells (append to description)
      description: 'AI fitness platform. Won the Lovable Hackathon.',
      // TODO: FILL IN SmartBells tech stack, e.g. ["React", "TypeScript", "Vite"]
      tech: ['React', 'TypeScript', 'Vite'],
      codeUrl: 'https://github.com/salomeshioshvili/SmartBells',
      // TODO: add SmartBells demoUrl if you have a live link
      demoUrl: '',
      position: positions[1],
    },
    {
      id: 3,
      number: '03',
      title: 'Ghosts of Wikipedia',
      category: 'DATA',
      subtitle: 'What Wikipedia forgot, brought back',
      description:
        'Brings back the sentences Wikipedia deleted, shows how each one was removed, and flags removals that look coordinated. Built at Junction 2026 for MariaDB\'s Wikipedia Through Time challenge, on 862,076 versions of 19,742 Finnish history articles. I built the data pipeline and the React frontend, including a time slider that shows an article as it stood on any day from 2003 to 2026.',
      tech: ['React', 'Vite', 'Python', 'FastAPI', 'MariaDB'],
      codeUrl: 'https://github.com/salomeshioshvili/ghosts_of_wikipedia',
      demoUrl: '',
      position: positions[2],
    },
    {
      id: 4,
      number: '04',
      title: 'Siesta',
      category: 'AI / EDGE / DEFENSE TECH',
      subtitle: 'Listen first, then look',
      description:
        'Low power drone detection node built at the European Defense Tech Hackathon Paris with a team of 4. A small audio model listens all the time and wakes the camera only when it hears rotors; a detector and tracker then follow drones as small as 7 pixels wide. I worked on the tracking. On validation our tracker scored MOTA +0.247 against the kit baseline\'s minus 0.013, with 3 ID switches.',
      tech: ['Python', 'RF DETR', 'PyTorch', 'ONNX'],
      codeUrl: 'https://github.com/TheAleZap/EU_DEFENSE_HACKATON',
      demoUrl: '',
      position: positions[3],
    },
    {
      id: 5,
      number: '05',
      title: 'HackJournal',
      category: 'CLOUD',
      subtitle: 'Split, ship and operate',
      description:
        'Hackathon journal app. A Flask monolith split into a log service and an insights service, each with its own SQL Server database, plus a static UI. Deployed with GitHub Actions and GHCR to Azure Container Apps.',
      tech: ['Python', 'Flask', 'SQL Server', 'GitHub Actions', 'Azure'],
      codeUrl: 'https://github.com/salomeshioshvili/HackJournal',
      demoUrl: 'https://sshioshvilieu2024ui.z28.web.core.windows.net',
      position: positions[4],
    },
    {
      id: 6,
      number: '06',
      title: 'Billy',
      category: 'SaaS',
      subtitle: 'Invoicing platform',
      description:
        'Live invoicing platform I built during my internship at Artspace. PHP, Laravel and MySQL, with multi currency support, recurring billing, VAT calculation and analytics. Unfortunately I can\'t share the code because of company rules.',
      tech: ['PHP', 'Laravel', 'MySQL'],
      // Private: company rules, cannot share links
      codeUrl: '',
      demoUrl: '',
      position: positions[5],
    },
    {
      id: 7,
      number: '07',
      title: 'Costuras de Paqui',
      category: 'WEB / TEAM PROJECT',
      subtitle: 'Order management system',
      description:
        'Order management system built with a team of 4. Django and PostgreSQL, 39 entity database, 6 workflows on one workflow engine, separate admin/staff/customer portals, Stripe Checkout. I designed the database and domain model.',
      tech: ['Python', 'Django', 'PostgreSQL', 'Stripe'],
      codeUrl: 'https://github.com/salomeshioshvili/costuras-de-paqui',
      // TODO: add Costuras de Paqui demoUrl if you have a live link
      demoUrl: '',
      position: positions[6],
    },
  ];

  // Close modal when Escape is pressed
  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="project-showcase">
      <div className="geometric-bg">
        <div className="geo-shape shape-1"></div>
        <div className="geo-shape shape-2"></div>
        <div className="geo-shape shape-3"></div>
      </div>

      <div className="projects-container">
        <div className="projects-header">
          <div className="section-label">SELECTED WORKS</div>
          <h2 className="projects-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="projects-subtitle">
            A few of the more recent ones: games, web apps, AI, SaaS, and some
            hackathon builds.
          </p>
        </div>

        <div className="projects-web">
          <svg
            className="connection-web"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="line-gradient-1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#8338ec" />
                <stop offset="100%" stopColor="#ff006e" />
              </linearGradient>
              <linearGradient
                id="line-gradient-2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ff006e" />
                <stop offset="100%" stopColor="#3a86ff" />
              </linearGradient>
              <linearGradient
                id="line-gradient-3"
                x1="0%"
                y1="100%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#3a86ff" />
                <stop offset="100%" stopColor="#8338ec" />
              </linearGradient>
            </defs>

            <line
              x1="10%"
              y1="15%"
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient-1)"
              strokeWidth="1"
              opacity="0.4"
            />
            <line
              x1="35%"
              y1="40%"
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient-1)"
              strokeWidth="1"
              opacity="0.4"
            />
            <line
              x1="70%"
              y1="20%"
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient-2)"
              strokeWidth="1"
              opacity="0.4"
            />
            <line
              x1="75%"
              y1="65%"
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient-2)"
              strokeWidth="1"
              opacity="0.4"
            />
            <line
              x1="15%"
              y1="70%"
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient-3)"
              strokeWidth="1"
              opacity="0.4"
            />
            <line
              x1="85%"
              y1="92%"
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient-3)"
              strokeWidth="1"
              opacity="0.4"
            />

            <line
              x1="10%"
              y1="15%"
              x2="35%"
              y2="40%"
              stroke="url(#line-gradient-1)"
              strokeWidth="0.5"
              opacity="0.3"
            />
            <line
              x1="35%"
              y1="40%"
              x2="70%"
              y2="20%"
              stroke="url(#line-gradient-2)"
              strokeWidth="0.5"
              opacity="0.3"
            />
            <line
              x1="70%"
              y1="20%"
              x2="75%"
              y2="65%"
              stroke="url(#line-gradient-2)"
              strokeWidth="0.5"
              opacity="0.3"
            />
            <line
              x1="15%"
              y1="70%"
              x2="75%"
              y2="65%"
              stroke="url(#line-gradient-3)"
              strokeWidth="0.5"
              opacity="0.3"
            />
            <line
              x1="15%"
              y1="70%"
              x2="85%"
              y2="92%"
              stroke="url(#line-gradient-3)"
              strokeWidth="0.5"
              opacity="0.3"
            />
            <line
              x1="49%"
              y1="85%"
              x2="70%"
              y2="70%"
              stroke="url(#line-gradient-3)"
              strokeWidth="0.6"
              opacity="0.35"
            />
            <line
              x1="49%"
              y1="85%"
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient-3)"
              strokeWidth="0.8"
              opacity="0.45"
            />

            <circle cx="50%" cy="50%" r="3" fill="#ff006e" opacity="0.6" />
          </svg>

          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className="project-node"
              style={{
                ...project.position,
                animationDelay: `${index * 0.15}s`,
              }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="node-inner">
                <div className="node-number">{project.number}</div>
                <div className="node-line-decoration"></div>
                <div className="node-content">
                  <div className="node-category">{project.category}</div>
                  <h3 className="node-title">{project.title}</h3>
                  <p className="node-subtitle">{project.subtitle}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            <div className="modal-header">
              <span className="modal-number">{selectedProject.number}</span>
              <span className="modal-category">{selectedProject.category}</span>
            </div>

            <div className="modal-info">
              <h3 className="modal-title">{selectedProject.title}</h3>
              <p className="modal-subtitle">{selectedProject.subtitle}</p>
              <p className="modal-description">{selectedProject.description}</p>
              {selectedProject.tech.length > 0 && (
                <div className="modal-tech">
                  {selectedProject.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {(hasUrl(selectedProject.demoUrl) ||
              hasUrl(selectedProject.codeUrl)) && (
              <div className="modal-links">
                {hasUrl(selectedProject.demoUrl) && (
                  <a
                    href={selectedProject.demoUrl}
                    className="modal-link demo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo
                  </a>
                )}
                {hasUrl(selectedProject.codeUrl) && (
                  <a
                    href={selectedProject.codeUrl}
                    className="modal-link code"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
                    </svg>
                    View code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectShowcase;
