import { useState } from 'react'
import './App.css'

function App() {
  const projects = [
    {
      id: 1,
      title: "🗂️ Kanban Pro",
      description: "Aplicación Full-Stack para gestión de tareas con autenticación de usuarios y persistencia de datos.",
      tech: ["Node.js", "Express", "PostgreSQL", "SupaBase", "Sequelize", "Handlebars", "HTML", "CSS", "JS", "JWT", "Bcrypt.js", "pnpm"],
      liveUrl: "https://ef-m8-proyecto-kanbanpro-kick-off-del.onrender.com/login",
      githubUrl: "https://github.com/SebastianLatorre/EF-M8-Proyecto-KanbanPro---Kick-off-del-Sprint-3-Fase-Final-/tree/main",
      icon: "📋"
    },
    {
      id: 2,
      title: "🍽️ Buscador de Recetas",
      description: "Aplicación frontend que consume una API externa para buscar recetas dinámicamente.",
      tech: ["HTML", "CSS", "JS"],
      liveUrl: "https://sebastianlatorre.github.io/EF-M3_Proyecto_Integrador_Sprint1/",
      githubUrl: "https://github.com/SebastianLatorre/EF-M3_Proyecto_Integrador_Sprint1",
      icon: "🥘"
    },
    {
      id: 3,
      title: "🌱 e-PlantShopping",
      description: "Aplicación para compra de plantas con carrito de compras.",
      tech: ["HTML", "CSS", "JS", "React"],
      liveUrl: "https://sebastianlatorre.github.io/e-plantShopping/",
      githubUrl: "https://github.com/SebastianLatorre/e-plantShopping",
      icon: "🪴"
    }
  ];
  const skills = [
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "React", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express", icon: "🚀" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Supabase", icon: "⚡" },
    { name: "Sequelize", icon: "🛠️" },
    { name: "Handlebars", icon: "🔥" },
    { name: "JWT", icon: "🔑" },
    { name: "Bcrypt.js", icon: "🔒" },
    { name: "pnpm", icon: "📦" }
  ];

  return (
    <div className="app-container">
      {/* Barra de Navegación */}
      <header className="header">
        <div className="logo">Sebastian Latorre</div>
        <nav className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      {/* Presentación */}
      <section id="inicio" className="hero">
        <h1>Hola, soy <span className="highlight">Sebastian Latorre</span></h1>
        <p>Desarrollador Full-Stack apasionado por crear aplicaciones web modernas, rápidas y escalables con experiencias de usuario excepcionales.</p>
        <a href="#proyectos" className="cta-button">Ver mis Proyectos</a>
      </section>

      {/* Habilidades */}
      <section id="habilidades" className="skills-section">
        <h2 className="section-title">Mis Habilidades</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <span className="skill-icon">{skill.icon}</span>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Proyectos */}
      <section id="proyectos" className="projects-section">
        <h2 className="section-title">Mis Proyectos</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image-placeholder">
                {project.icon}
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="tech-tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link link-live">Ver Demo en Vivo</a>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link link-github">Ver Código en GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pie de página */}
      <footer id="contacto" className="footer">
        <div className="social-links">
          <a href="https://linkedin.com/in/sebastianlatorred" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
          <a href="https://github.com/SebastianLatorre" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
        </div>
        <p>© {new Date().getFullYear()} Sebastian Latorre. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

export default App
