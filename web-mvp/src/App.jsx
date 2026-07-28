import { useMemo, useState } from 'react'
import { featuredSection, sections } from './data/sections'
import './App.css'

function App() {
  const [selectedSectionId, setSelectedSectionId] = useState(featuredSection.id)

  const selectedSection = useMemo(
    () =>
      sections.find((section) => section.id === selectedSectionId) ??
      featuredSection,
    [selectedSectionId],
  )

  return (
    <main className="app-shell">
      <header className="hero">
        <nav className="topbar" aria-label="Navegación principal">
          <a className="brand" href="#inicio" aria-label="Hypatia Kids Digital">
            <span className="brand-mark">H</span>
            <span>
              Hypatia Kids
              <strong>Digital</strong>
            </span>
          </a>
          <a className="topbar-link" href="#secciones">
            Explorar secciones
          </a>
        </nav>

        <section id="inicio" className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Revista científica para niños en versión digital</p>
            <h1>Explora dinosaurios, fósiles y ciencia viva</h1>
            <p className="hero-description">
              Un sitio educativo inspirado en Hypatia Kids para descubrir
              grandes historias de la Tierra con lenguaje curioso, visual y
              amigable.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#secciones">
                Ver secciones
              </a>
              <a className="button button-secondary" href="#dinosaurios">
                Empezar con dinosaurios
              </a>
            </div>
          </div>

          <aside className="mission-card" aria-label="Misión destacada">
            <span className="mission-label">Edición especial</span>
            <div className="dino-scene" aria-hidden="true">
              <span className="sun">☀️</span>
              <span className="dino">🦖</span>
              <span className="volcano">🌋</span>
            </div>
            <h2>¡Misión dinosaurio!</h2>
            <p>
              En la app móvil, los niños podrán armar tres dinosaurios y
              descubrir datos curiosos al completar cada ronda.
            </p>
          </aside>
        </section>
      </header>

      <section id="secciones" className="section-block">
        <div className="section-heading">
          <p className="kicker">Cinco caminos para explorar</p>
          <h2>Secciones del MVP</h2>
          <p>
            La web presenta contenido educativo resumido y la app usará estas
            mismas secciones como entrada al ecosistema.
          </p>
        </div>

        <div className="sections-grid">
          {sections.map((section) => (
            <button
              className={`section-card section-card-${section.color}`}
              key={section.id}
              type="button"
              onClick={() => setSelectedSectionId(section.id)}
              aria-pressed={section.id === selectedSection.id}
            >
              <span className="section-icon" aria-hidden="true">
                {section.icon}
              </span>
              <span className="section-content">
                <span className="section-eyebrow">{section.eyebrow}</span>
                <strong>{section.title}</strong>
                <span>{section.summary}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section
        id={selectedSection.id}
        className={`content-panel content-panel-${selectedSection.color}`}
      >
        <div>
          <p className="kicker">{selectedSection.eyebrow}</p>
          <h2>{selectedSection.title}</h2>
          <p className="section-summary">{selectedSection.summary}</p>
        </div>

        <article className="reading-card">
          {selectedSection.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
      </section>

      <section className="app-bridge">
        <div>
          <p className="kicker">Conexión con app móvil</p>
          <h2>Del minijuego al aprendizaje</h2>
          <p>
            Cuando el usuario termine el minijuego Arma el dinosaurio, la app
            podrá invitarlo a visitar esta web para aprender más sobre el tema.
          </p>
        </div>
        <a className="button button-primary" href="#dinosaurios">
          Ver contenido de dinosaurios
        </a>
      </section>
    </main>
  )
}

export default App
