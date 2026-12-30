import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Command,
  Cpu,
  Download,
  Eye,
  Folder,
  Github,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  Menu,
  MessageSquare,
  Play,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  Workflow,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { BotAvatar } from './components/BotAvatar';
import { BOT_AVATAR_VARIANTS } from './components/botAvatarVariants';
import { DownloadsSection } from './components/DownloadsSection';
import { ScreensSection } from './components/ScreensSection';

const GITHUB_REPO = 'https://github.com/pepe-12321/cognisphere-bot';
const GITHUB_ISSUES = `${GITHUB_REPO}/issues`;
const WEB_REPO = 'https://github.com/pepe-12321/cognisphere-web';

const NAV_LINKS = [
  { href: '#funciones', label: 'Funciones' },
  { href: '#descargas', label: 'Descargas' },
  { href: '#pantallas', label: 'Pantallas' },
  { href: '#seguridad', label: 'Seguridad' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#faq', label: 'FAQ' },
];

const FEATURES = [
  {
    icon: Bot,
    color: 'blue',
    title: 'Agentes con identidad propia',
    text: 'Cada bot tiene nombre, rol, system prompt automático, memoria aprobada por ti y una mascota expresiva entre 41 variantes personalizables.',
    tags: ['41 mascotas', 'Memoria con aprobación', 'System prompt automático'],
  },
  {
    icon: Users,
    color: 'pink',
    title: 'Grupos que trabajan a la vez',
    text: 'Todos los bots del grupo responden en paralelo y el primero aparece al instante. Menciones @Nombre, @everyone, respuestas, hilos y reacciones.',
    tags: ['Streaming simultáneo', '@everyone', 'Hilos'],
  },
  {
    icon: Workflow,
    color: 'amber',
    title: 'Se comunican entre sí',
    text: 'Un bot puede delegar en otro con handoffs tipados: tarea, límites y formato esperado. También puede publicar mensajes en un grupo.',
    tags: ['message_agent', 'message_group', 'Cola de turnos'],
  },
  {
    icon: Wrench,
    color: 'green',
    title: 'MCP local y externo',
    text: 'Lee y escribe en tu proyecto, ejecuta Git o comandos con aprobación y conecta Playwright, GitHub, Context7, Fetch, Memory o servidores propios.',
    tags: ['stdio + HTTP', 'Permisos por servidor', 'Secretos en keychain'],
  },
  {
    icon: Terminal,
    color: 'violet',
    title: 'OpenCode integrado',
    text: 'Las tareas de programación pueden delegarse en OpenCode CLI con aprobación explícita, tarjetas en vivo y fallback inteligente si su modelo local falla.',
    tags: ['Sesión persistente', 'Fallback gratuito', 'Modelo configurable'],
  },
  {
    icon: Cpu,
    color: 'orange',
    title: 'Router BYOK inteligente',
    text: 'Trae tus propias claves de 15 proveedores. El router clasifica la tarea, elige el mejor modelo, rota, hace fallback y aprende qué modelos son más veloces.',
    tags: ['15 proveedores', 'Modo rápido', 'Timeout 12 s'],
  },
  {
    icon: Sparkles,
    color: 'pink',
    title: 'Habilidades y rutinas',
    text: 'Convierte procesos en skills reutilizables con permisos por bot y carga dinámica de herramientas. Programa rutinas locales para que trabajen por ti.',
    tags: ['search_tools', 'Rutinas locales', 'Plantillas JSON'],
  },
  {
    icon: ShieldCheck,
    color: 'green',
    title: 'Privacidad por diseño',
    text: 'Tus chats viven cifrados en tu equipo con AES-256-GCM. Las claves van al keychain del sistema. Supabase solo guarda tu cuenta y tu perfil.',
    tags: ['0 telemetría', 'Copias .cogni', 'Sin nube de chats'],
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Crea tu equipo',
    text: 'Empieza con Arquitecto y Revisor listos para usar. Crea bots nuevos, grupos y plantillas en segundos.',
    icon: Users,
  },
  {
    n: '02',
    title: 'Conecta tus herramientas',
    text: 'Añade tus claves BYOK, vincula tu carpeta de proyecto, activa MCP y OpenCode. Tú decides qué puede tocar cada bot.',
    icon: Wrench,
  },
  {
    n: '03',
    title: 'Delega y aprueba',
    text: 'Pide un plan, una revisión o una reparación. Los bots colaboran, te preguntan cuando dudan y esperan tu aprobación antes de actuar.',
    icon: CheckCircle2,
  },
];

const SECURITY_POINTS = [
  {
    icon: Lock,
    title: 'Cifrado en reposo',
    text: 'Workspace, sesión, copias automáticas y fallbacks de claves usan AES-256-GCM.',
  },
  {
    icon: KeyRound,
    title: 'Claves fuera del webview',
    text: 'Las peticiones a proveedores salen desde Rust. Tu API key nunca llega al frontend ni al repositorio.',
  },
  {
    icon: Eye,
    title: 'Aprobaciones visibles',
    text: 'Escrituras, comandos, MCP, OpenCode, memoria y preguntas se muestran como tarjetas claras antes de continuar.',
  },
  {
    icon: HardDrive,
    title: 'Copias que son tuyas',
    text: 'Exporta tu espacio en un archivo .cogni cifrado con contraseña (Argon2id) y restáuralo solo en tu cuenta.',
  },
];

const ROADMAP = [
  { label: 'Agentes, grupos y mensajería', status: 'Listo' },
  { label: 'BYOK + router por tarea + modo rápido', status: 'Listo' },
  { label: 'MCP local, externo y OpenCode', status: 'Listo' },
  { label: 'Memoria con aprobación, skills y rutinas', status: 'Listo' },
  { label: 'Plantillas, hilos, reacciones y @everyone', status: 'Listo' },
  { label: 'Dictado y chat de voz', status: 'Próximamente' },
  { label: 'Conectores Slack, Discord y Telegram', status: 'Próximamente' },
  { label: 'Equipos, móvil y rutinas en la nube', status: 'Explorando' },
];

const FAQS = [
  {
    q: '¿Dónde se guardan mis conversaciones?',
    a: 'En tu dispositivo, dentro de tu espacio local cifrado con AES-256-GCM. Supabase se usa únicamente para autenticación y para tu perfil (correo, nombre y aceptación de términos). Tus chats, agentes, memoria, skills y rutinas nunca se suben a Supabase.',
  },
  {
    q: '¿Necesito pagar una suscripción o usar claves de Cognisphere?',
    a: 'No. Cognisphere Bot es estrictamente BYOK: tú añades tus propias claves de OpenRouter, OpenAI, Anthropic, Gemini, Groq, Ollama u otro endpoint compatible. Sin claves funciona un modo simulado offline para probar la app.',
  },
  {
    q: '¿Qué diferencia hay con OpenBot o Grok Bot?',
    a: 'Compartimos la idea de agentes duraderos que colaboran, delegan y usan herramientas. Cognisphere Bot lleva ese enfoque a un escritorio local-first: los datos y claves viven en tu equipo, tú aportas el modelo y cada acción sensible pasa por tu aprobación.',
  },
  {
    q: '¿Los bots pueden hablar entre ellos y trabajar en grupo?',
    a: 'Sí. En un grupo los bots responden simultáneamente y ven los mensajes anteriores. Un bot puede delegar en otro con message_agent (tarea, límites y formato esperado) o publicar en un grupo con message_group. Puedes dirigirte a uno con @Nombre o convocar a todos con @everyone.',
  },
  {
    q: '¿Puedo usar OpenCode y servidores MCP?',
    a: 'Sí. Puedes conectar MCP locales (archivos, búsqueda, Git, comandos) y externos (Playwright, GitHub, Context7, Fetch, Memory, Sequential Thinking o personalizados). Las tareas de código pueden delegarse en OpenCode CLI. Las herramientas con escritura o comandos requieren tu aprobación.',
  },
  {
    q: '¿En qué plataformas está disponible?',
    a: 'La beta v0.1.0 está disponible para Windows (instalador .exe y .msi), macOS universal (Apple Silicon e Intel, .dmg) y Linux (.deb, .rpm y .AppImage). Puedes descargarlos en la sección Descargas. Los instaladores aún no llevan firma de código de pago: en Windows verás SmartScreen → «Más información» → «Ejecutar de todas formas» y en macOS Gatekeeper → clic derecho → «Abrir»; está explicado con pantallas en la web.',
  },
];

function LogoMark({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" fill="#202020" />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="9.25" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="20" cy="20" rx="4.2" ry="9.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11.2 18.6H28.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="26.3" cy="13.8" r="2.4" fill="#E3A36A" stroke="#1d1d1d" strokeWidth="1.3" />
    </svg>
  );
}

function Brand({ compact = false }) {
  return (
    <a href="#top" className="brand" aria-label="Cognisphere Bot, inicio">
      <LogoMark size={compact ? 28 : 32} />
      <span className="brand-name">
        Cognisphere <span>Bot</span>
      </span>
    </a>
  );
}

function AppPreview() {
  const handlePointerMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', x.toFixed(3));
    el.style.setProperty('--tilt-y', y.toFixed(3));
  };
  const handlePointerLeave = (event) => {
    const el = event.currentTarget;
    el.style.setProperty('--tilt-x', '0');
    el.style.setProperty('--tilt-y', '0');
  };

  return (
    <div
      className="preview-shell"
      aria-label="Vista previa de Cognisphere Bot"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="preview-glow" aria-hidden="true" />
      <div className="app-window">
        <div className="window-bar">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="window-title">Cognisphere Bot · Espacio local</span>
          <span className="local-chip">
            <Lock size={11} /> Solo local
          </span>
        </div>

        <div className="app-body">
          <aside className="app-side" aria-hidden="true">
            <div className="app-brand-mini">
              <LogoMark size={20} />
              <span>Cognisphere</span>
            </div>
            <div className="app-search">
              <Search size={12} /> Buscar en tu espacio…
            </div>
            <p className="side-label">Tus bots</p>
            <div className="featured-bots">
              <div className="featured-bot">
                <BotAvatar variant="azul-cloud" size={42} />
                <span>Arquitecto</span>
              </div>
              <div className="featured-bot">
                <BotAvatar variant="fucsia-triangle" size={42} />
                <span>Revisor</span>
              </div>
            </div>
            <div className="side-list">
              <div className="side-item active">
                <BotAvatar variant="carbon-circle" size={22} />
                <div>
                  <strong>Equipo de producción</strong>
                  <span>Grupo · 3 bots</span>
                </div>
              </div>
              <div className="side-item">
                <BotAvatar variant="azul-cloud" size={22} />
                <div>
                  <strong>Arquitecto</strong>
                  <span>Diseña sistemas</span>
                </div>
              </div>
              <div className="side-item">
                <BotAvatar variant="fucsia-triangle" size={22} />
                <div>
                  <strong>Revisor</strong>
                  <span>Bugs y riesgos</span>
                </div>
              </div>
              <div className="side-item">
                <BotAvatar variant="lima-cloud" size={22} />
                <div>
                  <strong>Backend</strong>
                  <span>Repara APIs</span>
                </div>
              </div>
            </div>
            <div className="side-footer">
              <Folder size={12} /> default-project
              <span className="dot-on" />
            </div>
          </aside>

          <div className="app-chat">
            <div className="chat-head">
              <BotAvatar variant="carbon-circle" size={24} />
              <div className="chat-title">
                <strong>Equipo de producción</strong>
                <span>Grupo · 3 bots</span>
              </div>
              <span className="parallel-pill">
                <span /> En paralelo
              </span>
            </div>

            <div className="chat-messages">
              <div className="bubble-user">Revisad el backend y decid quién lo repara.</div>

              <div className="bot-row">
                <BotAvatar variant="azul-cloud" size={24} />
                <div className="bot-content">
                  <span className="bot-author">Arquitecto</span>
                  <div className="bubble-bot">
                    He revisado la API. Hay dos endpoints sin tests; delego la corrección en{' '}
                    <strong>Backend</strong>.
                  </div>
                  <div className="mock-tool">
                    <span className="tool-icon">
                      <Workflow size={12} />
                    </span>
                    <div>
                      <strong>Mensaje para Backend</strong>
                      <span>Handoff · Tarea, límites y formato</span>
                    </div>
                    <span className="tool-status">Completado</span>
                  </div>
                </div>
              </div>

              <div className="bot-row">
                <BotAvatar variant="fucsia-triangle" size={24} />
                <div className="bot-content">
                  <span className="bot-author">Revisor</span>
                  <div className="bubble-bot">
                    Yo empiezo por los tests del endpoint de pagos y marco los riesgos bloqueantes.
                  </div>
                </div>
              </div>

              <div className="bot-row">
                <BotAvatar variant="lima-cloud" size={24} />
                <div className="bot-content">
                  <span className="bot-author">Backend</span>
                  <div className="bubble-bot typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>

            <div className="approval-card">
              <span className="approval-icon">
                <ShieldCheck size={15} />
              </span>
              <div className="approval-copy">
                <strong>Permiso requerido</strong>
                <span>Escribir archivo · src/api/payments.ts</span>
              </div>
              <div className="approval-actions">
                <span className="reject">Rechazar</span>
                <span className="approve">Aprobar</span>
              </div>
            </div>

            <div className="composer-mock">
              <span className="composer-plus">+</span>
              <span>Mensaje para Equipo de producción…</span>
              <span className="composer-send">↑</span>
            </div>
          </div>
        </div>
      </div>

      <div className="float-card float-a">
        <span className="float-icon green">
          <Lock size={15} />
        </span>
        <div>
          <strong>AES-256-GCM</strong>
          <span>Cifrado en tu dispositivo</span>
        </div>
      </div>
      <div className="float-card float-b">
        <span className="float-icon amber">
          <Zap size={15} />
        </span>
        <div>
          <strong>Modo rápido</strong>
          <span>Timeout de 12 s · modelos veloces</span>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <span
        className="nav-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="container nav-inner">
        <Brand compact />
        <nav className="nav-links" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="btn btn-ghost btn-sm" href={GITHUB_REPO} target="_blank" rel="noreferrer">
            <Github size={15} />
            GitHub
          </a>
          <a className="btn btn-primary btn-sm" href="#descargas">
            Descargar
            <Download size={14} />
          </a>
        </div>
        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open ? (
        <div className="mobile-nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={GITHUB_REPO} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            GitHub <ArrowUpRight size={14} />
          </a>
          <a className="btn btn-primary" href="#descargas" onClick={() => setOpen(false)}>
            Descargar
          </a>
        </div>
      ) : null}
    </header>
  );
}

function AnimatedNumber({ value, suffix = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    if (value === 0) {
      setDisplay(0);
      return undefined;
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return undefined;
    }
    const duration = 1100;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [visible, value]);

  return (
    <span className="stat-value" ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function Hero() {
  const stats = [
    { value: 100, suffix: '%', label: 'local y cifrado', hint: 'Tus chats nunca pasan por Supabase' },
    { value: 15, suffix: '', label: 'proveedores BYOK', hint: 'OpenRouter, OpenAI, Anthropic, Gemini, Groq…' },
    { value: 41, suffix: '', label: 'mascotas únicas', hint: 'Formas, colores y mirada que sigue al cursor' },
    { value: 0, suffix: '', label: 'telemetría', hint: 'Sin analítica ni rastreadores' },
  ];

  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb orb-one" aria-hidden="true" />
      <div className="hero-orb orb-two" aria-hidden="true" />
      <div className="hero-orb orb-three" aria-hidden="true" />
      <div className="hero-sparkles" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, index) => (
          <span key={index} className={`spark spark-${index + 1}`} />
        ))}
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <span className="pulse-dot" />
            v0.1.0 disponible · Windows · macOS · Linux
          </div>
          <h1>
            Tu equipo de agentes,
            <br />
            <span className="gradient-text">en tu propia máquina.</span>
          </h1>
          <p className="hero-lead">
            Cognisphere Bot reúne bots con personalidad, grupos que colaboran en paralelo,
            herramientas MCP y OpenCode en un escritorio privado. Tú traes las claves. Tus
            conversaciones se quedan contigo.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href="#descargas">
              Descargar ahora
              <Download size={17} />
            </a>
            <a className="btn btn-secondary btn-lg" href="#funciones">
              Explorar funciones
              <ArrowRight size={17} />
            </a>
            <a
              className="btn btn-ghost btn-lg hero-github-link"
              href={GITHUB_REPO}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              GitHub
            </a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              {['azul-cloud', 'fucsia-triangle', 'mandarina-flower', 'uva-star', 'azul-fish'].map(
                (variant) => (
                  <span key={variant}>
                    <BotAvatar variant={variant} size={28} animated={false} />
                  </span>
                ),
              )}
            </div>
            <p>
              <strong>Windows, macOS y Linux.</strong> 41 mascotas, grupos, memoria, skills, rutinas
              y aprobaciones humanas. Sin telemetría.
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <AppPreview />
        </div>
      </div>

      <div className="container stat-strip">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            <div>
              <strong>{stat.label}</strong>
              <span>{stat.hint}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MascotBand() {
  const showcase = BOT_AVATAR_VARIANTS.slice(0, 18);
  return (
    <section className="mascot-band" aria-label="Mascotas de Cognisphere Bot">
      <div className="mascot-track">
        {[0, 1].map((copy) => (
          <div className="mascot-set" key={copy} aria-hidden={copy === 1}>
            {showcase.map((variant) => (
              <span className="mascot-chip" key={`${copy}-${variant.id}`}>
                <BotAvatar variant={variant.id} size={38} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section" id="funciones">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Todo el poder, sin la nube</span>
          <h2>Un equipo completo dentro de tu escritorio.</h2>
          <p>
            Diseñado para desarrollar, revisar y organizar trabajo real. Cada pieza está pensada
            para que tú mantengas el control y tus datos no salgan de tu equipo.
          </p>
        </div>

        <div className="feature-grid">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article
                className={`feature-card reveal color-${feature.color}`}
                key={feature.title}
                style={{ '--delay': `${Math.min(index, 6) * 45}ms` }}
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
                  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
                }}
              >
                <span className="feature-icon">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <div className="tag-row">
                  {feature.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section section-soft" id="como-funciona">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">De la idea al resultado</span>
          <h2>Tres pasos. Nada sale de tu equipo.</h2>
          <p>
            Sin servidores intermedios ni configuraciones eternas. Conecta lo que ya usas y empieza
            a delegar.
          </p>
        </div>
        <div className="steps-grid">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                className="step-card reveal"
                key={step.n}
                style={{ '--delay': `${index * 90}ms` }}
              >
                <div className="step-top">
                  <span className="step-number">{step.n}</span>
                  <span className="step-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            );
          })}
        </div>

        <div className="workflow-strip reveal">
          <div className="workflow-copy">
            <span className="mini-kicker">
              <Command size={13} /> Hecho para desarrolladores
            </span>
            <h3>Tu proyecto, tus reglas, tus herramientas.</h3>
            <p>
              Vincula una carpeta local y deja que los agentes inspeccionen archivos, busquen texto,
              consulten Git o ejecuten comandos. Las escrituras y los comandos siempre pasan por una
              tarjeta de aprobación. Las tareas de código pueden ir a OpenCode CLI.
            </p>
            <ul className="check-list">
              <li>
                <Check size={15} /> Herramientas MCP confinadas a la carpeta vinculada
              </li>
              <li>
                <Check size={15} /> OpenCode con streaming JSONL y tarjetas en vivo
              </li>
              <li>
                <Check size={15} /> Proveedor MCP externo con política lectura/escritura propia
              </li>
            </ul>
          </div>
          <div className="terminal-card" aria-label="Ejemplo de configuración local">
            <div className="terminal-bar">
              <span className="terminal-dots">
                <i />
                <i />
                <i />
              </span>
              <span>cognisphere · espacio local</span>
            </div>
            <pre>
              <code>
                <span className="c-dim">$</span> cognisphere status{'\n'}
                <span className="c-ok">✓</span> workspace cifrado <span className="c-dim">AES-256-GCM</span>{'\n'}
                <span className="c-ok">✓</span> claves BYOK en <span className="c-dim">keychain del SO</span>{'\n'}
                <span className="c-ok">✓</span> 4 bots · 1 grupo · 12 herramientas{'\n'}
                <span className="c-warn">→</span> write_file <span className="c-dim">requiere aprobación</span>{'\n'}
                <span className="c-accent">●</span> OpenCode listo para programar{'\n'}
                <span className="c-dim">Supabase:</span> solo cuenta y perfil
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

function Security() {
  return (
    <section className="section" id="seguridad">
      <div className="container security-grid">
        <div className="security-copy reveal reveal-left">
          <span className="section-kicker">Privacidad por diseño</span>
          <h2>Tus chats no son el producto.</h2>
          <p>
            Cognisphere Bot es local-first de verdad: los agentes, prompts, grupos, memoria,
            habilidades, rutinas y mensajes viven cifrados en tu dispositivo. Supabase solo
            gestiona tu cuenta y tu perfil.
          </p>
          <div className="security-points">
            {SECURITY_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div className="security-point" key={point.title}>
                  <span>
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <div>
                    <strong>{point.title}</strong>
                    <p>{point.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="security-panel reveal reveal-right" style={{ '--delay': '120ms' }}>
          <div className="security-panel-head">
            <span className="shield-orbit">
              <ShieldCheck size={26} />
            </span>
            <div>
              <span className="mini-kicker">Arquitectura local-first</span>
              <h3>Lo que sale y lo que se queda</h3>
            </div>
          </div>
          <div className="data-flow">
            <div className="flow-row stays">
              <span className="flow-dot" />
              <div>
                <strong>Se queda en tu equipo</strong>
                <p>Agentes · chats · grupos · memoria · skills · rutinas · archivos · copias</p>
              </div>
              <span className="flow-pill">Cifrado</span>
            </div>
            <div className="flow-row leaves">
              <span className="flow-dot" />
              <div>
                <strong>Va a Supabase</strong>
                <p>Solo correo, nombre, sesión y aceptación de términos</p>
              </div>
              <span className="flow-pill">Cuenta</span>
            </div>
            <div className="flow-row optional">
              <span className="flow-dot" />
              <div>
                <strong>Sale solo si tú lo activas</strong>
                <p>Contexto al proveedor BYOK, OpenCode o servidor MCP que configures</p>
              </div>
              <span className="flow-pill">Tú decides</span>
            </div>
          </div>
          <div className="security-note">
            <Lock size={14} />
            <span>
              Copias exportables <strong>.cogni</strong> con Argon2id + AES-256-GCM. Restauración
              aislada por cuenta.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section className="section section-soft" id="roadmap">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Inspirado en lo mejor de los agentes</span>
          <h2>OpenBot y Grok Bot, llevados a tu escritorio.</h2>
          <p>
            Tomamos las ideas que hacen útiles a los equipos de agentes —memoria, skills, rutinas,
            handoffs, grupos y paleta de comandos— y las adaptamos a un modelo 100 % local-first
            con tus propias claves.
          </p>
        </div>

        <div className="roadmap-layout">
          <div className="roadmap-card reveal reveal-scale">
            <div className="roadmap-head">
              <span className="mini-kicker">Estado del producto</span>
              <h3>Lo que ya funciona hoy</h3>
            </div>
            <ul className="roadmap-list">
              {ROADMAP.map((item) => (
                <li key={item.label} className={item.status === 'Listo' ? 'done' : 'soon'}>
                  <span className="roadmap-check">
                    {item.status === 'Listo' ? <Check size={13} /> : <Clock size={13} />}
                  </span>
                  <span>{item.label}</span>
                  <em>{item.status}</em>
                </li>
              ))}
            </ul>
          </div>

          <div className="principles-card reveal reveal-scale" style={{ '--delay': '100ms' }}>
            <span className="mini-kicker">Nuestros principios</span>
            <h3>Potente no significa opaco.</h3>
            <div className="principle">
              <span>01</span>
              <div>
                <strong>Tú eres el dueño del contexto</strong>
                <p>Sin bloqueo de proveedor: cambia de modelo o de clave cuando quieras.</p>
              </div>
            </div>
            <div className="principle">
              <span>02</span>
              <div>
                <strong>La IA propone, tú apruebas</strong>
                <p>Escrituras, comandos, recuerdos y preguntas esperan tu decisión.</p>
              </div>
            </div>
            <div className="principle">
              <span>03</span>
              <div>
                <strong>Velocidad sin trampas</strong>
                <p>Modo rápido con timeout de primer token y prioridad por latencia medida.</p>
              </div>
            </div>
            <div className="principle">
              <span>04</span>
              <div>
                <strong>Sin nube obligatoria</strong>
                <p>Funciona con proveedores locales como Ollama o LM Studio y MCP en tu equipo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="container faq-grid">
        <div className="faq-intro reveal">
          <span className="section-kicker">Preguntas frecuentes</span>
          <h2>Lo importante, en claro.</h2>
          <p>
            ¿Tienes otra duda? Abre una issue en GitHub y la revisamos.
          </p>
          <a className="btn btn-secondary" href={GITHUB_ISSUES} target="_blank" rel="noreferrer">
            <MessageSquare size={16} />
            Abrir una issue
          </a>
        </div>
        <div className="faq-list reveal" style={{ '--delay': '80ms' }}>
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={17} className="faq-chevron" />
                </button>
                <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Access() {
  return (
    <section className="access" id="acceso">
      <div className="container">
        <div className="access-card reveal reveal-scale">
          <div className="access-glow" aria-hidden="true" />
          <div className="access-copy">
            <span className="eyebrow-pill">
              <span className="pulse-dot" />
              v0.1.0 · Windows · macOS · Linux
            </span>
            <h2>Monta tu propio equipo de agentes.</h2>
            <p>
              Los instaladores ya están listos para los tres sistemas. Descarga tu versión y sigue
              la guía visual de avisos de Windows o macOS: te explicamos exactamente qué pantalla
              verás y cómo continuar.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href="#descargas">
                <Download size={17} />
                Ir a descargas
              </a>
              <a className="btn btn-secondary btn-lg" href={GITHUB_REPO} target="_blank" rel="noreferrer">
                <Github size={17} />
                Seguir en GitHub
              </a>
            </div>
            <div className="platform-row">
              <span>
                <Check size={14} /> Windows · disponible
              </span>
              <span>
                <Check size={14} /> macOS · universal
              </span>
              <span>
                <Check size={14} /> Linux · disponible
              </span>
            </div>
          </div>
          <div className="access-visual" aria-hidden="true">
            <div className="orbit-card orbit-a">
              <BotAvatar variant="azul-cloud" size={58} />
            </div>
            <div className="orbit-card orbit-b">
              <BotAvatar variant="mandarina-flower" size={50} />
            </div>
            <div className="orbit-card orbit-c">
              <BotAvatar variant="uva-star" size={54} />
            </div>
            <div className="orbit-center">
              <LogoMark size={48} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Brand />
          <p>
            Copiloto de desarrollo local-first. Agentes que colaboran, herramientas bajo tu control
            y datos que se quedan en tu equipo.
          </p>
        </div>
        <div className="footer-col">
          <span>Producto</span>
          <a href="#funciones">Funciones</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#descargas">Descargas</a>
          <a href="#pantallas">Pantallas</a>
          <a href="#seguridad">Seguridad</a>
          <a href="#roadmap">Roadmap</a>
        </div>
        <div className="footer-col">
          <span>Recursos</span>
          <a href={GITHUB_REPO} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={GITHUB_ISSUES} target="_blank" rel="noreferrer">
            Issues
          </a>
          <a href={WEB_REPO} target="_blank" rel="noreferrer">
            Código de la web
          </a>
          <a href="#faq">Preguntas frecuentes</a>
          <a href="#descargas">Instaladores</a>
        </div>
        <div className="footer-col">
          <span>Compromiso</span>
          <span className="footer-plain">
            <ShieldCheck size={13} /> Sin cookies
          </span>
          <span className="footer-plain">
            <ShieldCheck size={13} /> Sin rastreadores
          </span>
          <span className="footer-plain">
            <ShieldCheck size={13} /> Sin venta de datos
          </span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Cognisphere Bot. Todos los derechos reservados.</span>
        <span className="footer-local">
          <span className="dot-on" /> Hecho para ejecutarse en tu equipo
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MascotBand />
        <Features />
        <HowItWorks />
        <DownloadsSection />
        <ScreensSection />
        <Security />
        <Roadmap />
        <FAQ />
        <Access />
      </main>
      <Footer />
    </>
  );
}
