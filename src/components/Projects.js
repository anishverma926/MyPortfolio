// c:\Users\mansi shah\Desktop\dhanvi_postfolio\src\components\Projects.js
import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'VibeTalk- RealTime Chat Application',
      description: 'Engineered a real-time chat platform with React and Socket.io, enabling secure bidirectional communication.',
      image: "/projects/project3.png",
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB'],
      github: 'https://github.com/anishverma926/Chat-App',
      live: 'https://realtime-chat-app-crfj.onrender.com/'
    },
    {
      id: 2,
      title: 'FoodieGo - Food Delivery Web App',
      description: 'A full-stack food delivery platform with secure JWT authentication, dynamic cart management, and an admin panel for order and product management.',
      image: "/projects/project1.png", // ✅ add image
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'RestAPI', 'MongoDB'],
      github: 'https://github.com/anishverma926/Food-Delivery-App',
      live: 'https://food-delivery-website-ulq6.onrender.com/'
    },
    {
      id: 3,
      title: 'AI Virtual Assistant (Gemini API + MERN)',
      description: 'Built an AI-powered assistant that integrates Gemini LLM + YouTube API for contextual, multi-modal responses.',
      image: "/projects/project2.png",
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'Gemini LLM', 'YouTube API', 'MongoDB'],
      github: 'https://github.com/anishverma926/Virtual-Assistant',
      live: 'https://virtual-assistant-frontend-5j0y.onrender.com/'
    },
    {
      id: 4,
      title: "Bookstore App",
      description:
        "A responsive MERN stack application with user authentication, light/dark mode, and course access. Built for both desktop and mobile users.",
      image: "/projects/bookstore.png",
      technologies: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
      github: "https://github.com/anishverma926/BookStoreApp",
      // live: 'https://realtime-chat-app-crfj.onrender.com/'
    },
    {
      id: 5,
      title: "Random Password Generator",
      description:
        "A customizable JavaScript tool that generates secure passwords using user-selected character sets. Includes one-click copy and browser compatibility.",
      image: "/projects/project4.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/anishverma926/Password-Generator",
    },
  ];

  return (
    <section id="projects" className="section projects-section" style={{ backgroundColor: '#1a1a1a', minHeight: '100vh', padding: '80px 0' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <h2 className="section-title" style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem', color: '#64ffda' }}>
          Featured Projects
        </h2>
        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              style={{
                background: 'rgba(100, 255, 218, 0.05)',
                borderRadius: '15px',
                border: '1px solid rgba(100, 255, 218, 0.1)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* ✅ Project Image */}
              {project.image && (
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    className="project-img"
                  />
                </div>
              )}

              {/* ✅ Project Content */}
              <div className="project-content" style={{ padding: '2rem', flex: '1', display: 'flex', flexDirection: 'column' }}>
                <div className="project-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.5rem', color: '#64ffda', flex: 1, margin: 0 }}>
                    {project.title}
                  </h3>
                  <div className="project-links" style={{ display: 'flex', gap: '0.5rem' }}>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '40px',
                        height: '40px',
                        background: 'rgba(100, 255, 218, 0.1)',
                        borderRadius: '50%',
                        color: '#64ffda',
                        fontSize: '1.2rem'
                      }}>
                        <FaGithub />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '40px',
                        height: '40px',
                        background: 'rgba(100, 255, 218, 0.1)',
                        borderRadius: '50%',
                        color: '#64ffda',
                        fontSize: '1.2rem'
                      }}>
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>
                <p style={{ color: '#a0a0a0', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  {project.description}
                </p>
                <div className="project-technologies" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                  {project.technologies && project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag" style={{
                      background: 'linear-gradient(45deg, #64ffda, #00bcd4)',
                      color: '#0a0a0a',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '15px',
                      fontSize: '0.8rem',
                      fontWeight: '600'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* ✅ GitHub CTA */}
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <a
            href="https://github.com/anishverma926"
            target="_blank"
            rel="noopener noreferrer"
            className="view-more-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 2rem',
              background: 'linear-gradient(45deg, #64ffda, #00bcd4)',
              color: '#0a0a0a',
              textDecoration: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <FaGithub style={{ fontSize: '1.2rem' }} />
            View More Work on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
