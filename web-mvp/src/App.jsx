import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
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

const seoByPath = {
  '/': {
    title: 'Hypatia Kids Digital | Ciencia para niñas y niños',
    description:
      'Explora dinosaurios, fósiles, Pangea, extinciones y ciencia viva con contenido educativo para niñas y niños.',
  },
  '/secciones/dinosaurios': {
    title: 'Dinosaurios | Hypatia Kids Digital',
    description:
      'Conoce la Era Mesozoica, la alimentación de los dinosaurios, sus fósiles y algunos hallazgos en México.',
  },
  '/secciones/extincion': {
    title: 'Extinción y asteroide | Hypatia Kids Digital',
    description:
      'Descubre las pistas científicas del impacto de Chicxulub y la extinción ocurrida al final del Cretácico.',
  },
  '/secciones/paleontologia': {
    title: 'Paleontología y fósiles | Hypatia Kids Digital',
    description:
      'Aprende cómo huesos, dientes, huellas y conchas ayudan a reconstruir la vida del pasado.',
  },
  '/secciones/pangea': {
    title: 'Pangea y eras geológicas | Hypatia Kids Digital',
    description:
      'Explora el movimiento de los continentes, Pangea y los grandes periodos de la Era Mesozoica.',
  },
  '/secciones/ciencia-viva': {
    title: 'Ciencia viva | Hypatia Kids Digital',
    description:
      'Descubre células, ADN, ajolotes, microbiota y otras historias de la vida que nos rodea.',
  },
  '/creditos': {
    title: 'Acerca del proyecto y créditos | Hypatia Kids Digital',
    description:
      'Conoce el origen académico de Hypatia Kids Digital, los créditos de la revista y las fuentes científicas consultadas.',
  },
}

function SiteEffects() {
  const location = useLocation()

  useEffect(() => {
    const seo = seoByPath[location.pathname] ?? {
      title: 'Página no encontrada | Hypatia Kids Digital',
      description: 'Continúa explorando ciencia con Hypatia Kids Digital.',
    }
    document.title = seo.title

    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', seo.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', seo.title)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', seo.description)
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute('content', `${window.location.origin}${location.pathname}`)
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', seo.title)
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', seo.description)
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', `${window.location.origin}${location.pathname}`)

    document.getElementById('main-content')?.focus({ preventScroll: true })

    if (location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView()
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location])

  return null
}

function TopicLinks({ mobile = false }) {
  const location = useLocation()

  return (
    <div
      className={mobile ? 'mobile-topic-links' : 'topbar-actions'}
      onClick={
        mobile
          ? (event) => event.currentTarget.closest('details')?.removeAttribute('open')
          : undefined
      }
    >
      <Link className="topbar-link" to="/#secciones">
        Secciones
      </Link>
      {sections.map((section) => (
        <Link
          aria-current={location.pathname === section.path ? 'page' : undefined}
          className="topbar-link topbar-link-strong"
          key={section.id}
          to={section.path}
        >
          {section.title.replace(' y fósiles', '').replace(' y asteroide', '').replace(' y eras geológicas', '')}
        </Link>
      ))}
      <Link
        aria-current={location.pathname === '/creditos' ? 'page' : undefined}
        className="topbar-link"
        to="/creditos"
      >
        Créditos
      </Link>
    </div>
  )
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
      <TopicLinks />
      <details className="mobile-topic-menu">
        <summary>Explorar</summary>
        <TopicLinks mobile />
      </details>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Hypatia Kids Digital</strong>
        <p>Una experiencia educativa para explorar ciencia con curiosidad.</p>
      </div>
      <nav aria-label="Navegación del pie de página">
        <Link to="/">Inicio</Link>
        <Link to="/#secciones">Secciones</Link>
        <Link to="/creditos">Acerca del proyecto y créditos</Link>
      </nav>
    </footer>
  )
}

function HomePage() {
  return (
    <main id="main-content" className="app-shell" tabIndex="-1">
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
          <h2>Secciones educativas</h2>
          <p>
            Cada tarjeta presenta un tema de la revista. Explora cinco páginas
            con información clara, visual y adaptada para la lectura digital.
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
            lo invita a visitar esta web para aprender más sobre el tema.
          </p>
        </div>
        <Link className="button button-primary" to="/secciones/dinosaurios">
          Ver contenido de dinosaurios
        </Link>
      </section>
      <Footer />
    </main>
  )
}

function TopicPage({ pageKey }) {
  const config = pageConfig[pageKey]
  const page = config.data

  return (
    <main id="main-content" className={`app-shell topic-${config.variant}`} tabIndex="-1">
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
          <img
            className="topic-hero-image"
            src={config.image}
            alt={config.imageAlt}
            width="1200"
            height="760"
            decoding="async"
          />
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
      <Footer />
    </main>
  )
}

const editorialCredits = [
  ['Coordinación editorial', 'Obed Ramos González'],
  ['Corrección de estilo', 'Ana Barriga Montoya'],
  ['Diseño, ilustración y portada', 'Azucena Urbina Arias'],
  ['Diseño', 'Mariana Yokébed Parra Rodríguez'],
  ['Fotografía', 'Mario Alberto Escobedo Pérez'],
]

const collaborators = [
  'Obed Ramos González',
  'María del Rosario Luján Díaz',
  'Salvador Medina Feliciano',
  'Yaretzy Yolotzin Coronel García / PAUTA Morelos',
  'Alanna Yomara García López / PAUTA Morelos',
  'Erick Mattias Romero Romero / PAUTA Morelos',
]

const scienceSources = [
  {
    title: 'Dinosaurios y fósiles',
    organization: 'Smithsonian National Museum of Natural History',
    href: 'https://naturalhistory.si.edu/explore/dinosaurs-fossils',
  },
  {
    title: 'Asteroides y cráter de Chicxulub',
    organization: 'NASA',
    href: 'https://www.nasa.gov/learning-resources/what-are-asteroids-ages-14-18/',
  },
  {
    title: 'Tectónica de placas y deriva continental',
    organization: 'U.S. Geological Survey',
    href: 'https://www.usgs.gov/educational-resources/plate-tectonics',
  },
  {
    title: 'Mary Anning y el descubrimiento de fósiles',
    organization: 'Natural History Museum, Londres',
    href: 'https://www.nhm.ac.uk/discover/mary-anning-unsung-hero.html',
  },
  {
    title: 'Regeneración de extremidades en ajolotes',
    organization: 'Universidad Nacional Autónoma de México',
    href: 'https://www.dgcs.unam.mx/boletin/bdboletin/2022_1064.html',
  },
]

function CreditsPage() {
  return (
    <main id="main-content" className="app-shell credits-page" tabIndex="-1">
      <header className="page-hero">
        <Topbar />
        <section className="credits-hero">
          <div>
            <p className="kicker">Acerca del proyecto</p>
            <h1>Ciencia que continúa en digital</h1>
            <p>
              Hypatia Kids Digital es un proyecto académico de divulgación
              científica inspirado en la revista Hypatia Kids y desarrollado
              como parte de un proyecto de estadías profesionales.
            </p>
          </div>
          <div className="credits-edition" aria-label="Edición de referencia">
            <span aria-hidden="true">📖</span>
            <strong>Edición de referencia</strong>
            <p>Hypatia Kids · Año 24 · Núm. 03 · 2024</p>
          </div>
        </section>
      </header>

      <section className="credits-content">
        <article className="credits-card credits-card-wide">
          <p className="kicker">Origen y alcance</p>
          <h2>Una adaptación educativa</h2>
          <p>
            La plataforma organiza y adapta contenidos científicos para una
            experiencia web accesible, acompañada por una aplicación Android
            enfocada en actividades educativas. El Museo de Ciencias de Morelos
            participa como referente temático del proyecto móvil.
          </p>
          <p>
            Este proyecto tiene fines académicos y de divulgación. La revista,
            su identidad editorial y sus contenidos originales corresponden a
            sus respectivas instituciones y personas responsables.
          </p>
        </article>

        <article className="credits-card">
          <p className="kicker">Publicación original</p>
          <h2>Créditos editoriales seleccionados</h2>
          <dl className="credits-list">
            {editorialCredits.map(([role, name]) => (
              <div key={role}>
                <dt>{role}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="credits-card">
          <p className="kicker">Edición núm. 03</p>
          <h2>Colaboradores</h2>
          <ul className="plain-list">
            {collaborators.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </article>

        <article className="credits-card credits-card-wide">
          <p className="kicker">Instituciones</p>
          <h2>Vinculación institucional</h2>
          <ul className="institution-grid">
            <li>Consejo de Ciencia y Tecnología del Estado de Morelos</li>
            <li>Museo de Ciencias de Morelos</li>
            <li>Secretaría de Desarrollo Económico y del Trabajo</li>
            <li>Gobierno del Estado de Morelos</li>
          </ul>
        </article>

        <article className="credits-card credits-card-wide">
          <p className="kicker">Consulta y verificación</p>
          <h2>Fuentes científicas complementarias</h2>
          <p>
            Además de la revista de referencia, el contenido digital se
            contrastó con recursos educativos de instituciones científicas.
          </p>
          <ul className="sources-list">
            {scienceSources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer">
                  <strong>{source.title}</strong>
                  <span>{source.organization} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </article>
      </section>
      <Footer />
    </main>
  )
}

function NotFoundPage() {
  return (
    <main id="main-content" className="app-shell not-found" tabIndex="-1">
      <Topbar />
      <section className="not-found-card">
        <p className="kicker">Ruta no encontrada</p>
        <h1>Esta expedición aún no existe</h1>
        <p>Vuelve al inicio para seguir explorando Hypatia Kids Digital.</p>
        <Link className="button button-primary" to="/">
          Volver al inicio
        </Link>
      </section>
      <Footer />
    </main>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <SiteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/secciones/dinosaurios" element={<TopicPage pageKey="dinosaurios" />} />
        <Route path="/secciones/extincion" element={<TopicPage pageKey="extincion" />} />
        <Route path="/secciones/paleontologia" element={<TopicPage pageKey="paleontologia" />} />
        <Route path="/secciones/pangea" element={<TopicPage pageKey="pangea" />} />
        <Route path="/secciones/ciencia-viva" element={<TopicPage pageKey="cienciaViva" />} />
        <Route path="/creditos" element={<CreditsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
