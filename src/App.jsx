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
  User,
  Users,
  Workflow,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from './auth/AuthContext';
import { AuthModal } from './components/AuthModal';
import { BotAvatar } from './components/BotAvatar';
import { BOT_AVATAR_VARIANTS } from './components/botAvatarVariants';
import { DonationFab } from './components/DonationFab';
import { DownloadsSection } from './components/DownloadsSection';
import { LegalPage } from './components/LegalPages';
import { MobileHandoff } from './components/MobileHandoff';
import { ScreensSection } from './components/ScreensSection';

const GITHUB_REPO = 'https://github.com/pepe-12321/cognisphere-bot';
const GITHUB_ISSUES = `${GITHUB_REPO}/issues`;
const WEB_REPO = 'https://github.com/pepe-12321/cognisphere-web';

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#downloads', label: 'Downloads' },
  { href: '#screens', label: 'Screens' },
  { href: '#security', label: 'Security' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#faq', label: 'FAQ' },
];

const FEATURES = [
  {
    icon: Bot,
    color: 'blue',
    title: 'Agents with their own identity',
    text: 'Every bot has a name, role, automatic system prompt, human-approved memory and an expressive mascot from 41 customizable variants.',
    tags: ['41 mascots', 'Approved memory', 'Automatic system prompt'],
  },
  {
    icon: Users,
    color: 'pink',
    title: 'Groups that work at the same time',
    text: 'All bots in a group respond in parallel and the first reply appears instantly. @Name mentions, @everyone, replies, threads and reactions.',
    tags: ['Simultaneous streaming', '@everyone', 'Threads'],
  },
  {
    icon: Workflow,
    color: 'amber',
    title: 'They talk to each other',
    text: 'A bot can delegate to another with typed handoffs: task, bounds and expected format. It can also post messages to a group.',
    tags: ['message_agent', 'message_group', 'Turn queue'],
  },
  {
    icon: Wrench,
    color: 'green',
    title: 'Local and external MCP',
    text: 'Read and write in your project, run Git or commands with approval and connect Playwright, GitHub, Context7, Fetch, Memory or custom servers.',
    tags: ['stdio + HTTP', 'Per-server permissions', 'Secrets in keychain'],
  },
  {
    icon: Terminal,
    color: 'violet',
    title: 'Integrated OpenCode',
    text: 'Coding tasks can be delegated to OpenCode CLI with explicit approval, live cards and smart fallback when its local model fails.',
    tags: ['Persistent session', 'Free fallback', 'Configurable model'],
  },
  {
    icon: Cpu,
    color: 'orange',
    title: 'Smart BYOK router',
    text: 'Bring your own keys from 15 providers. The router classifies the task, picks the best model, rotates, falls back and learns which models are fastest.',
    tags: ['15 providers', 'Fast mode', '12 s timeout'],
  },
  {
    icon: Sparkles,
    color: 'pink',
    title: 'Skills and routines',
    text: 'Turn processes into reusable skills with per-bot permissions and dynamic tool loading. Schedule local routines so they work for you.',
    tags: ['search_tools', 'Local routines', 'JSON templates'],
  },
  {
    icon: ShieldCheck,
    color: 'green',
    title: 'Privacy by design',
    text: 'Your chats live encrypted on your device with AES-256-GCM. Keys go to the OS keychain. Supabase only stores your account and profile.',
    tags: ['Zero telemetry', '.cogni backups', 'No chat cloud'],
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Create your team',
    text: 'Start with Architect and Reviewer ready to go. Create new bots, groups and templates in seconds.',
    icon: Users,
  },
  {
    n: '02',
    title: 'Connect your tools',
    text: 'Add your BYOK keys, link your project folder, enable MCP and OpenCode. You decide what each bot can touch.',
    icon: Wrench,
  },
  {
    n: '03',
    title: 'Delegate and approve',
    text: 'Ask for a plan, a review or a fix. Bots collaborate, ask you when unsure and wait for your approval before acting.',
    icon: CheckCircle2,
  },
];

const SECURITY_POINTS = [
  {
    icon: Lock,
    title: 'Encryption at rest',
    text: 'Workspace, session, automatic backups and key fallbacks use AES-256-GCM.',
  },
  {
    icon: KeyRound,
    title: 'Keys outside the webview',
    text: 'Provider requests go out from Rust. Your API key never reaches the frontend or the repository.',
  },
  {
    icon: Eye,
    title: 'Visible approvals',
    text: 'Writes, commands, MCP, OpenCode, memory and questions appear as clear cards before continuing.',
  },
  {
    icon: HardDrive,
    title: 'Backups that are yours',
    text: 'Export your workspace to a password-encrypted .cogni file (Argon2id) and restore it only on your account.',
  },
];

const ROADMAP = [
  { label: 'Agents, groups and messaging', status: 'Ready' },
  { label: 'BYOK + task router + fast mode', status: 'Ready' },
  { label: 'Local MCP, external MCP and OpenCode', status: 'Ready' },
  { label: 'Approval-based memory, skills and routines', status: 'Ready' },
  { label: 'Templates, threads, reactions and @everyone', status: 'Ready' },
  { label: 'Voice dictation and voice chat', status: 'Soon' },
  { label: 'Slack, Discord and Telegram connectors', status: 'Soon' },
  { label: 'Teams, mobile and cloud routines', status: 'Exploring' },
];

const FAQS = [
  {
    q: 'Where are my conversations stored?',
    a: 'On your device, inside your local workspace encrypted with AES-256-GCM. Supabase is used only for authentication and your profile (email, name and terms acceptance). Your chats, agents, memory, skills and routines are never uploaded to Supabase.',
  },
  {
    q: 'Do I need a subscription or Cognisphere keys?',
    a: 'No. Cognisphere Bot is strictly BYOK: you add your own keys for OpenRouter, OpenAI, Anthropic, Gemini, Groq, Ollama or any compatible endpoint. Without keys, an offline simulated mode lets you try the app.',
  },
  {
    q: 'How is it different from OpenBot or Grok Bot?',
    a: 'We share the idea of durable agents that collaborate, delegate and use tools. Cognisphere Bot brings that approach to a local-first desktop: data and keys live on your machine, you provide the model and every sensitive action goes through your approval.',
  },
  {
    q: 'Can bots talk to each other and work in groups?',
    a: 'Yes. In a group, bots respond simultaneously and see previous messages. A bot can delegate to another with message_agent (task, bounds and expected format) or post to a group with message_group. You can address one bot with @Name or call everyone with @everyone.',
  },
  {
    q: 'Can I use OpenCode and MCP servers?',
    a: 'Yes. You can connect local MCP (files, search, Git, commands) and external MCP (Playwright, GitHub, Context7, Fetch, Memory, Sequential Thinking or custom). Coding tasks can be delegated to OpenCode CLI. Tools that write files or run commands require your approval.',
  },
  {
    q: 'Which platforms are available?',
    a: 'Beta v0.1.1 is available for Windows (.exe and .msi installers), macOS universal (Apple Silicon and Intel, .dmg) and Linux (.deb, .rpm and .AppImage). You can download them in the Downloads section. The installers are not code-signed yet: on Windows you will see SmartScreen → More info → Run anyway, and on macOS Gatekeeper → right-click → Open; the website shows the exact screens.',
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
    <a href="#top" className="brand" aria-label="Cognisphere Bot, home">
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
      aria-label="Cognisphere Bot preview"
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
          <span className="window-title">Cognisphere Bot · Local workspace</span>
          <span className="local-chip">
            <Lock size={11} /> Local only
          </span>
        </div>

        <div className="app-body">
          <aside className="app-side" aria-hidden="true">
            <div className="app-brand-mini">
              <LogoMark size={20} />
              <span>Cognisphere</span>
            </div>
            <div className="app-search">
              <Search size={12} /> Search your workspace…
            </div>
            <p className="side-label">Your bots</p>
            <div className="featured-bots">
              <div className="featured-bot">
                <BotAvatar variant="azul-cloud" size={42} />
                <span>Architect</span>
              </div>
              <div className="featured-bot">
                <BotAvatar variant="fucsia-triangle" size={42} />
                <span>Reviewer</span>
              </div>
            </div>
            <div className="side-list">
              <div className="side-item active">
                <BotAvatar variant="carbon-circle" size={22} />
                <div>
                  <strong>Production team</strong>
                  <span>Group · 3 bots</span>
                </div>
              </div>
              <div className="side-item">
                <BotAvatar variant="azul-cloud" size={22} />
                <div>
                  <strong>Architect</strong>
                  <span>Designs systems</span>
                </div>
              </div>
              <div className="side-item">
                <BotAvatar variant="fucsia-triangle" size={22} />
                <div>
                  <strong>Reviewer</strong>
                  <span>Bugs and risks</span>
                </div>
              </div>
              <div className="side-item">
                <BotAvatar variant="lima-cloud" size={22} />
                <div>
                  <strong>Backend</strong>
                  <span>Fixes APIs</span>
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
                <strong>Production team</strong>
                <span>Group · 3 bots</span>
              </div>
              <span className="parallel-pill">
                <span /> In parallel
              </span>
            </div>

            <div className="chat-messages">
              <div className="bubble-user">Review the backend and decide who fixes it.</div>

              <div className="bot-row">
                <BotAvatar variant="azul-cloud" size={24} />
                <div className="bot-content">
                  <span className="bot-author">Architect</span>
                  <div className="bubble-bot">
                    I reviewed the API. Two endpoints have no tests; I&apos;m delegating the fix to{' '}
                    <strong>Backend</strong>.
                  </div>
                  <div className="mock-tool">
                    <span className="tool-icon">
                      <Workflow size={12} />
                    </span>
                    <div>
                      <strong>Message to Backend</strong>
                      <span>Handoff · Task, bounds and format</span>
                    </div>
                    <span className="tool-status">Completed</span>
                  </div>
                </div>
              </div>

              <div className="bot-row">
                <BotAvatar variant="fucsia-triangle" size={24} />
                <div className="bot-content">
                  <span className="bot-author">Reviewer</span>
                  <div className="bubble-bot">
                    I&apos;ll start with tests for the payments endpoint and flag blocking risks.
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
                <strong>Permission required</strong>
                <span>Write file · src/api/payments.ts</span>
              </div>
              <div className="approval-actions">
                <span className="reject">Reject</span>
                <span className="approve">Approve</span>
              </div>
            </div>

            <div className="composer-mock">
              <span className="composer-plus">+</span>
              <span>Message Production team…</span>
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
          <span>Encrypted on your device</span>
        </div>
      </div>
      <div className="float-card float-b">
        <span className="float-icon amber">
          <Zap size={15} />
        </span>
        <div>
          <strong>Fast mode</strong>
          <span>12 s timeout · fast models</span>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  const { user, profile, openAuth } = useAuth();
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
        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="btn btn-ghost btn-sm nav-github" href={GITHUB_REPO} target="_blank" rel="noreferrer">
            <Github size={15} />
            GitHub
          </a>
          {user ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm nav-account-btn"
              onClick={() => openAuth('account')}
              title={user.email}
            >
              <span className="nav-account-avatar">
                {(profile?.full_name || user.email || 'C').trim().slice(0, 1).toUpperCase()}
              </span>
              <span className="nav-account-label">
                {profile?.full_name?.split(' ')[0] || user.email?.split('@')[0] || 'Account'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm nav-signin-btn"
              onClick={() => openAuth('signin')}
            >
              <User size={14} />
              Sign in
            </button>
          )}
          <a className="btn btn-primary btn-sm" href="#downloads">
            Download
            <Download size={14} />
          </a>
        </div>
        <a
          className="nav-mobile-github"
          href={GITHUB_REPO}
          target="_blank"
          rel="noreferrer"
          aria-label="Cognisphere Bot on GitHub"
          title="Cognisphere Bot on GitHub"
        >
          <Github size={19} />
        </a>
        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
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
          <a
            href="#account"
            onClick={(event) => {
              event.preventDefault();
              setOpen(false);
              openAuth(user ? 'account' : 'signin');
            }}
          >
            {user ? (
              <>
                <User size={15} /> {profile?.full_name?.split(' ')[0] || user.email}
              </>
            ) : (
              <>
                <User size={15} /> Sign in / Create account
              </>
            )}
          </a>
          <a className="btn btn-primary" href="#downloads" onClick={() => setOpen(false)}>
            Download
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
  const { user, profile, openAuth } = useAuth();
  const stats = [
    { value: 100, suffix: '%', label: 'local & encrypted', hint: 'Your chats never go through Supabase' },
    { value: 15, suffix: '', label: 'BYOK providers', hint: 'OpenRouter, OpenAI, Anthropic, Gemini, Groq…' },
    { value: 41, suffix: '', label: 'unique mascots', hint: 'Shapes, colors and eyes that follow your cursor' },
    { value: 0, suffix: '', label: 'telemetry', hint: 'No analytics or trackers' },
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
            v0.1.1 available · Windows · macOS · Linux
          </div>
          <h1>
            Your team of agents,
            <br />
            <span className="gradient-text">on your own machine.</span>
          </h1>
          <p className="hero-lead">
            Cognisphere Bot brings together bots with personality, groups that collaborate in
            parallel, MCP tools and OpenCode on a private desktop. You bring the keys. Your
            conversations stay with you.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href="#downloads">
              Download now
              <Download size={17} />
            </a>
            <a className="btn btn-secondary btn-lg" href="#features">
              Explore features
              <ArrowRight size={17} />
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-lg hero-github-link"
              onClick={() => openAuth(user ? 'account' : 'signin')}
            >
              <User size={17} />
              {user ? profile?.full_name?.split(' ')[0] || 'Account' : 'Sign in'}
            </button>
          </div>
          <div className="hero-trust" aria-label="Trust and privacy">
            <span>
              <ShieldCheck size={14} /> Open source MIT
            </span>
            <span>·</span>
            <span>Local-first · no telemetry</span>
            <span>·</span>
            <a href={GITHUB_REPO} target="_blank" rel="noreferrer">
              <Github size={14} /> View source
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
              <strong>Windows, macOS and Linux.</strong> 41 mascots, groups, memory, skills, routines
              and human approvals. Zero telemetry.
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
    <section className="mascot-band" aria-label="Cognisphere Bot mascots">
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
    <section className="section" id="features">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">All the power, none of the cloud</span>
          <h2>A complete team inside your desktop.</h2>
          <p>
            Built to develop, review and organize real work. Every piece is designed so you stay in
            control and your data never leaves your machine.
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
    <section className="section section-soft" id="how-it-works">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">From idea to result</span>
          <h2>Three steps. Nothing leaves your machine.</h2>
          <p>
            No middle servers, no endless setup. Connect what you already use and start delegating.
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
              <Command size={13} /> Built for developers
            </span>
            <h3>Your project, your rules, your tools.</h3>
            <p>
              Link a local folder and let agents inspect files, search text, check Git or run
              commands. Writes and commands always go through an approval card. Coding tasks can be
              handed to OpenCode CLI.
            </p>
            <ul className="check-list">
              <li>
                <Check size={15} /> MCP tools confined to the linked folder
              </li>
              <li>
                <Check size={15} /> OpenCode with JSONL streaming and live cards
              </li>
              <li>
                <Check size={15} /> External MCP provider with its own read/write policy
              </li>
            </ul>
          </div>
          <div className="terminal-card" aria-label="Example local configuration">
            <div className="terminal-bar">
              <span className="terminal-dots">
                <i />
                <i />
                <i />
              </span>
              <span>cognisphere · local workspace</span>
            </div>
            <pre>
              <code>
                <span className="c-dim">$</span> cognisphere status{'\n'}
                <span className="c-ok">✓</span> workspace encrypted <span className="c-dim">AES-256-GCM</span>{'\n'}
                <span className="c-ok">✓</span> BYOK keys in <span className="c-dim">OS keychain</span>{'\n'}
                <span className="c-ok">✓</span> 4 bots · 1 group · 12 tools{'\n'}
                <span className="c-warn">→</span> write_file <span className="c-dim">requires approval</span>{'\n'}
                <span className="c-accent">●</span> OpenCode ready to code{'\n'}
                <span className="c-dim">Supabase:</span> account and profile only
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
    <section className="section" id="security">
      <div className="container security-grid">
        <div className="security-copy reveal reveal-left">
          <span className="section-kicker">Privacy by design</span>
          <h2>Your chats are not the product.</h2>
          <p>
            Cognisphere Bot is truly local-first: agents, prompts, groups, memory, skills, routines
            and messages live encrypted on your device. Supabase only manages your account and
            profile.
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
              <span className="mini-kicker">Local-first architecture</span>
              <h3>What leaves and what stays</h3>
            </div>
          </div>
          <div className="data-flow">
            <div className="flow-row stays">
              <span className="flow-dot" />
              <div>
                <strong>Stays on your device</strong>
                <p>Agents · chats · groups · memory · skills · routines · files · backups</p>
              </div>
              <span className="flow-pill">Encrypted</span>
            </div>
            <div className="flow-row leaves">
              <span className="flow-dot" />
              <div>
                <strong>Goes to Supabase</strong>
                <p>Only email, name, session and terms acceptance</p>
              </div>
              <span className="flow-pill">Account</span>
            </div>
            <div className="flow-row optional">
              <span className="flow-dot" />
              <div>
                <strong>Leaves only if you enable it</strong>
                <p>Context sent to your BYOK provider, OpenCode or MCP server</p>
              </div>
              <span className="flow-pill">You decide</span>
            </div>
          </div>
          <div className="security-note">
            <Lock size={14} />
            <span>
              Exportable <strong>.cogni</strong> backups with Argon2id + AES-256-GCM. Restore
              isolated per account.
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
          <span className="section-kicker">Inspired by the best of agents</span>
          <h2>OpenBot and Grok Bot, brought to your desktop.</h2>
          <p>
            We took the ideas that make agent teams useful —memory, skills, routines, handoffs,
            groups and command palette— and adapted them to a 100% local-first model with your own
            keys.
          </p>
        </div>

        <div className="roadmap-layout">
          <div className="roadmap-card reveal reveal-scale">
            <div className="roadmap-head">
              <span className="mini-kicker">Product status</span>
              <h3>What already works today</h3>
            </div>
            <ul className="roadmap-list">
              {ROADMAP.map((item) => (
                <li key={item.label} className={item.status === 'Ready' ? 'done' : 'soon'}>
                  <span className="roadmap-check">
                    {item.status === 'Ready' ? <Check size={13} /> : <Clock size={13} />}
                  </span>
                  <span>{item.label}</span>
                  <em>{item.status}</em>
                </li>
              ))}
            </ul>
          </div>

          <div className="principles-card reveal reveal-scale" style={{ '--delay': '100ms' }}>
            <span className="mini-kicker">Our principles</span>
            <h3>Powerful doesn&apos;t mean opaque.</h3>
            <div className="principle">
              <span>01</span>
              <div>
                <strong>You own your context</strong>
                <p>No vendor lock-in: switch models or keys whenever you want.</p>
              </div>
            </div>
            <div className="principle">
              <span>02</span>
              <div>
                <strong>AI proposes, you approve</strong>
                <p>Writes, commands, memories and questions wait for your decision.</p>
              </div>
            </div>
            <div className="principle">
              <span>03</span>
              <div>
                <strong>Speed without tricks</strong>
                <p>Fast mode with first-token timeout and priority based on measured latency.</p>
              </div>
            </div>
            <div className="principle">
              <span>04</span>
              <div>
                <strong>No mandatory cloud</strong>
                <p>Works with local providers like Ollama or LM Studio and MCP on your machine.</p>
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
          <span className="section-kicker">Frequently asked questions</span>
          <h2>The important stuff, made clear.</h2>
          <p>
            Have another question? Open an issue on GitHub and we&apos;ll take a look.
          </p>
          <a className="btn btn-secondary" href={GITHUB_ISSUES} target="_blank" rel="noreferrer">
            <MessageSquare size={16} />
            Open an issue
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
  const { user, openAuth } = useAuth();
  return (
    <section className="access" id="access">
      <div className="container">
        <div className="access-card reveal reveal-scale">
          <div className="access-glow" aria-hidden="true" />
          <div className="access-copy">
            <span className="eyebrow-pill">
              <span className="pulse-dot" />
              v0.1.1 · Windows · macOS · Linux
            </span>
            <h2>Build your own team of agents.</h2>
            <p>
              Installers are ready for all three platforms. Download your build and follow the
              visual guide for Windows or macOS warnings: we show exactly what screen you&apos;ll
              see and how to continue.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href="#downloads">
                <Download size={17} />
                Go to downloads
              </a>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() => openAuth(user ? 'account' : 'signup')}
              >
                <User size={17} />
                {user ? 'My account' : 'Create free account'}
              </button>
            </div>
            <div className="platform-row">
              <span>
                <Check size={14} /> Windows · available
              </span>
              <span>
                <Check size={14} /> macOS · universal
              </span>
              <span>
                <Check size={14} /> Linux · available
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
            Local-first development copilot. Agents that collaborate, tools under your control and
            data that stays on your machine.
          </p>
        </div>
        <div className="footer-col">
          <span>Product</span>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#downloads">Downloads</a>
          <a href="#screens">Screens</a>
          <a href="#security">Security</a>
          <a href="#roadmap">Roadmap</a>
        </div>
        <div className="footer-col">
          <span>Resources</span>
          <a href={GITHUB_REPO} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={GITHUB_ISSUES} target="_blank" rel="noreferrer">
            Issues
          </a>
          <a href={WEB_REPO} target="_blank" rel="noreferrer">
            Website source
          </a>
          <a href="#faq">FAQ</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href={GITHUB_REPO} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="#downloads">Installers</a>
        </div>
        <div className="footer-col">
          <span>Commitment</span>
          <span className="footer-plain">
            <ShieldCheck size={13} /> No cookies
          </span>
          <span className="footer-plain">
            <ShieldCheck size={13} /> No trackers
          </span>
          <span className="footer-plain">
            <ShieldCheck size={13} /> No data selling
          </span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Cognisphere Bot. All rights reserved.</span>
        <span className="footer-local">
          <span className="dot-on" /> Built to run on your machine
        </span>
      </div>
    </footer>
  );
}

function LandingPage() {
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
        <MobileHandoff />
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
      <DonationFab />
      <AuthModal />
    </>
  );
}

export default function App() {
  const path =
    typeof window !== 'undefined'
      ? window.location.pathname.replace(/\/+$/, '') || '/'
      : '/';
  if (path === '/terms') return <LegalPage kind="terms" />;
  if (path === '/privacy') return <LegalPage kind="privacy" />;
  return <LandingPage />;
}
