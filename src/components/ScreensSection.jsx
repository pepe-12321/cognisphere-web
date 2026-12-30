import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';

const SCREENS = [
  {
    id: 'home',
    title: 'Tu equipo, listo para empezar',
    caption: 'Arquitecto y Revisor vienen configurados. Crea bots, grupos y plantillas en segundos.',
    src: '/screens/app-home.png',
    alt: 'Pantalla de inicio de Cognisphere Bot con los agentes Arquitecto y Revisor',
  },
  {
    id: 'chat',
    title: 'Respuestas con código y contexto',
    caption: 'Streaming en vivo, tablas, bloques de código, aprobaciones humanas y memoria por bot.',
    src: '/screens/app-chat.png',
    alt: 'Conversación real de Cognisphere Bot con plan sugerido, tabla y bloque de código',
  },
  {
    id: 'settings',
    title: 'Ajustes, BYOK y privacidad',
    caption: 'Proveedores, MCP, habilidades, rutinas, copias cifradas y términos en un mismo lugar.',
    src: '/screens/app-settings.png',
    alt: 'Pantalla de Ajustes de Cognisphere Bot con perfil, almacenamiento cifrado y privacidad',
  },
];

export function ScreensSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') setActive((index) => (index + 1) % SCREENS.length);
      if (event.key === 'ArrowLeft') {
        setActive((index) => (index - 1 + SCREENS.length) % SCREENS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const current = active !== null ? SCREENS[active] : null;

  return (
    <section className="section screens-section" id="pantallas">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Pantallas reales</span>
          <h2>Así se ve por dentro.</h2>
          <p>
            Capturas de la app de escritorio: sin maquetas de marketing, lo que ves es la interfaz
            que vas a instalar. Pulsa cualquier pantalla para ampliarla.
          </p>
        </div>

        <div className="screens-grid">
          {SCREENS.map((screen, index) => (
            <button
              type="button"
              className={`screen-card reveal ${index === 1 ? 'screen-card-wide' : ''}`}
              key={screen.id}
              onClick={() => setActive(index)}
              style={{ '--delay': `${index * 90}ms` }}
              aria-label={`Ampliar pantalla: ${screen.title}`}
            >
              <span className="screen-frame">
                <span className="screen-frame-bar" aria-hidden="true">
                  <span className="window-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="screen-frame-title">Cognisphere Bot · {screen.id === 'home' ? 'Chat' : screen.id === 'chat' ? 'Conversación' : 'Ajustes'}</span>
                  <Maximize2 size={12} />
                </span>
                <img src={screen.src} alt={screen.alt} loading="lazy" />
              </span>
              <span className="screen-meta">
                <strong>{screen.title}</strong>
                <span>{screen.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {current ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setActive(null)}>
          <div className="lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <img src={current.src} alt={current.alt} />
            <div className="lightbox-bar">
              <div>
                <strong>{current.title}</strong>
                <span>{current.caption}</span>
              </div>
              <div className="lightbox-actions">
                <button
                  type="button"
                  onClick={() => setActive((index) => (index - 1 + SCREENS.length) % SCREENS.length)}
                  aria-label="Pantalla anterior"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((index) => (index + 1) % SCREENS.length)}
                  aria-label="Pantalla siguiente"
                >
                  <ArrowRight size={18} />
                </button>
                <button type="button" onClick={() => setActive(null)} aria-label="Cerrar">
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
