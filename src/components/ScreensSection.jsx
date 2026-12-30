import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';

const SCREENS = [
  {
    id: 'home',
    title: 'Your team, ready to start',
    caption: 'Architect and Reviewer come preconfigured. Create bots, groups and templates in seconds.',
    src: '/screens/app-home.png',
    alt: 'Cognisphere Bot home screen with the Architect and Reviewer agents',
  },
  {
    id: 'chat',
    title: 'Answers with code and context',
    caption: 'Live streaming, tables, code blocks, human approvals and per-bot memory.',
    src: '/screens/app-chat.png',
    alt: 'Real Cognisphere Bot conversation with a suggested plan, table and code block',
  },
  {
    id: 'settings',
    title: 'Settings, BYOK and privacy',
    caption: 'Providers, MCP, skills, routines, encrypted backups and terms in one place.',
    src: '/screens/app-settings.png',
    alt: 'Cognisphere Bot Settings screen with profile, encrypted storage and privacy',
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
    <section className="section screens-section" id="screens">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Real screens</span>
          <h2>See what it looks like inside.</h2>
          <p>
            Captures from the desktop app: no marketing mockups, what you see is the interface you
            are going to install. Click any screen to enlarge it.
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
              aria-label={`Enlarge screen: ${screen.title}`}
            >
              <span className="screen-frame">
                <span className="screen-frame-bar" aria-hidden="true">
                  <span className="window-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="screen-frame-title">Cognisphere Bot · {screen.id === 'home' ? 'Chat' : screen.id === 'chat' ? 'Conversation' : 'Settings'}</span>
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
                  aria-label="Previous screen"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((index) => (index + 1) % SCREENS.length)}
                  aria-label="Next screen"
                >
                  <ArrowRight size={18} />
                </button>
                <button type="button" onClick={() => setActive(null)} aria-label="Close">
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
