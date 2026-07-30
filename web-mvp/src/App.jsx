import { Link, Route, Routes } from 'react-router-dom'
import dinosaurHero from './assets/dinosaur-hero.svg'
import extinctionHero from './assets/extinction-hero.svg'
import livingScienceHero from './assets/living-science-hero.svg'
import pangeaHero from './assets/pangea-hero.svg'
import paleontologyHero from './assets/paleontology-hero.svg'
import {
  dinosaurPage,
  extinctionPage,
  livingSciencePage,
  pangeaPage,
  paleontologyPage,
  sections,
} from './data/sections'
import './App.css'

const pageConfig = {
  dinosaurios: {
    data: dinosaurPage,
    image: dinosaurHero,
    imageAlt: 'Ilustración infantil de dinosaurios en un paisaje prehistórico',
    variant: 'green',
  },
  extincion: {
    data: extinctionPage,
    image: extinctionHero,
    imageAlt:
      'Ilustración infantil de un asteroide cruzando el cielo sobre un paisaje prehistórico',
    variant: 'orange',
  },
  paleontologia: {
    data: paleontologyPage,
    image: paleontologyHero,
    imageAlt:
      'Ilustración infantil de una excavación paleontológica con fósiles y una lupa',
    variant: 'purple',
  },
  pangea: {
    data: pangeaPage,
    image: pangeaHero,
    imageAlt:
      'Ilustración infantil del planeta Tierra con continentes tipo rompecabezas y capas geológicas',
    variant: 'blue',
  },
  cienciaViva: {
    data: livingSciencePage,
    image: livingScienceHero,
    imageAlt:
      'Ilustración infantil con células, ADN, ajolote, plantas y microorganismos',
    variant: 'yellow',
  },
}

function Topbar() {
  return (
    <nav className="topbar" aria-label="Navegación principal">
      <Link className="brand" to="/" aria-label="Hypatia Kids Digital">
        <span className="brand-mark">H</span>
        <span>
          Hypatia Kids
          <strong>Digital</strong>
        </span>
      </Link>
      <div className="topbar-actions">
        <Link className="topbar-link" to="/#secciones">
          Explorar secciones
        </Link>
        <Link className="topbar-link topbar-link-strong" to="/secciones/dinosaurios">
          Dinosaurios
        </Link>
        <Link className="topbar-link topbar-link-strong" to="/secciones/extincion">
          Extinción
        </Link>
        <Link className="topbar-link topbar-link-strong" to="/secciones/paleontologia">
          Paleontología
        </Link>
        <Link className="topbar-link topbar-link-strong" to="/secciones/pangea">
          Pangea
        </Link>
        <Link className="topbar-link topbar-link-strong" to="/secciones/ciencia-viva">
          Ciencia viva
        </Link>
      </div>
    </nav>
  )
}

function HomePage() {
  return (
    <main className="app-shell">
      <header className="hero">
        <Topbar />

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
              <Link className="button button-secondary" to="/secciones/dinosaurios">
                Empezar con dinosaurios
              </Link>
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
            Cada tarjeta presenta un tema de la revista. Ya puedes explorar las
            cinco páginas completas del MVP usando una navegación clara y
            consistente.
          </p>
        </div>

        <div className="sections-grid">
          {sections.map((section) => (
            <article
              className={`section-card section-card-${section.color}`}
              key={section.id}
            >
              <span className="section-icon" aria-hidden="true">
                {section.icon}
              </span>
              <span className="section-content">
                <span className="section-eyebrow">{section.eyebrow}</span>
                <strong>{section.title}</strong>
                <span>{section.summary}</span>
              </span>
              {section.available ? (
                <Link className="section-action" to={section.path}>
                  Ver más información
                </Link>
              ) : (
                <span className="section-action section-action-disabled">
                  Próximamente
                </span>
              )}
            </article>
          ))}
        </div>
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
        <Link className="button button-primary" to="/secciones/dinosaurios">
          Ver contenido de dinosaurios
        </Link>
      </section>
    </main>
  )
}

function TopicPage({ pageKey }) {
  const config = pageConfig[pageKey]
  const page = config.data

  return (
    <main className={`app-shell topic-${config.variant}`}>
      <header className="page-hero">
        <Topbar />
        <section className="topic-page-hero">
          <div className="topic-page-copy">
            <Link className="back-link" to="/">
              ← Volver al inicio
            </Link>
            <p className="kicker">{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
          </div>
          <img className="topic-hero-image" src={config.image} alt={config.imageAlt} />
        </section>
      </header>

      <section className="topic-blocks">
        {page.blocks.map((block) => (
          <article className="info-block" key={block.title}>
            <span className="info-icon" aria-hidden="true">
              {block.icon}
            </span>
            <div>
              <h2>{block.title}</h2>
              <p>{block.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="curious-section">
        <div className="section-heading">
          <p className="kicker">Datos curiosos</p>
          <h2>{page.factsTitle}</h2>
          <p>{page.factsIntro}</p>
        </div>
        <div className="facts-grid">
          {page.curiousFacts.map((fact) => (
            <article className="fact-card" key={fact.name}>
              <span>{fact.label}</span>
              <h3>{fact.name}</h3>
              <p>{fact.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mobile-game-callout">
        <div>
          <p className="kicker">{page.callout.eyebrow}</p>
          <h2>{page.callout.title}</h2>
          <p>{page.callout.text}</p>
        </div>
        <Link className="button button-primary" to="/">
          {page.callout.action}
        </Link>
      </section>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="app-shell not-found">
      <Topbar />
      <section className="not-found-card">
        <p className="kicker">Ruta no encontrada</p>
        <h1>Esta expedición aún no existe</h1>
        <p>Vuelve al inicio para seguir explorando Hypatia Kids Digital.</p>
        <Link className="button button-primary" to="/">
          Volver al inicio
        </Link>
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/secciones/dinosaurios" element={<TopicPage pageKey="dinosaurios" />} />
      <Route path="/secciones/extincion" element={<TopicPage pageKey="extincion" />} />
      <Route path="/secciones/paleontologia" element={<TopicPage pageKey="paleontologia" />} />
      <Route path="/secciones/pangea" element={<TopicPage pageKey="pangea" />} />
      <Route path="/secciones/ciencia-viva" element={<TopicPage pageKey="cienciaViva" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
