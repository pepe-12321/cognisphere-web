import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  MousePointerClick,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AppleLogo, LinuxLogo, WindowsLogo } from './PlatformLogos';

const PLATFORM_ORDER = ['macos', 'windows', 'linux'];

const PLATFORMS = {
  macos: {
    label: 'macOS',
    short: 'macOS',
    badge: 'Universal',
    title: 'Cognisphere Bot para macOS',
    subtitle: 'Un solo DMG que funciona en Apple Silicon y en Mac con Intel.',
    requirement: 'macOS 10.15 o superior · x86_64 + arm64',
    icon: AppleLogo,
    accent: 'blue',
    downloads: [
      {
        label: 'Descargar DMG universal',
        file: '/downloads/Cognisphere-Bot-0.1.0-universal.dmg',
        meta: 'DMG · 6.3 MB',
        primary: true,
      },
    ],
    note: 'Abre el DMG, arrastra Cognisphere Bot a Aplicaciones y expulsa la imagen.',
  },
  windows: {
    label: 'Windows',
    short: 'Windows',
    badge: 'x64',
    title: 'Cognisphere Bot para Windows',
    subtitle: 'Instalación por usuario, sin permisos de administrador.',
    requirement: 'Windows 10 u 11 · 64 bits',
    icon: WindowsLogo,
    accent: 'cyan',
    downloads: [
      {
        label: 'Descargar instalador .exe',
        file: '/downloads/Cognisphere-Bot-0.1.0-x64-setup.exe',
        meta: 'NSIS · 2.5 MB',
        primary: true,
      },
      {
        label: 'Descargar paquete .msi',
        file: '/downloads/Cognisphere-Bot-0.1.0-x64.msi',
        meta: 'MSI · 3.2 MB',
        primary: false,
      },
    ],
    note: 'El .exe es la opción recomendada; usa el .msi si prefieres Windows Installer o un despliegue administrado.',
  },
  linux: {
    label: 'Linux',
    short: 'Linux',
    badge: 'x64',
    title: 'Cognisphere Bot para Linux',
    subtitle: 'Paquetes nativos para Debian/Ubuntu, Fedora/RHEL y AppImage portable.',
    requirement: 'Linux x86_64 · entorno de escritorio con WebKitGTK 4.1',
    icon: LinuxLogo,
    accent: 'amber',
    downloads: [
      {
        label: 'Descargar paquete .deb',
        file: '/downloads/Cognisphere-Bot-0.1.0-amd64.deb',
        meta: 'Debian / Ubuntu · 4.0 MB',
        primary: true,
      },
      {
        label: 'Descargar paquete .rpm',
        file: '/downloads/Cognisphere-Bot-0.1.0-x86_64.rpm',
        meta: 'Fedora / RHEL · 4.0 MB',
        primary: false,
      },
      {
        label: 'Descargar AppImage',
        file: '/downloads/Cognisphere-Bot-0.1.0-amd64.AppImage',
        meta: 'Portable · 79 MB',
        primary: false,
      },
    ],
    note: 'El AppImage solo necesita permiso de ejecución: chmod +x y doble clic.',
  },
};

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}

function CopyButton({ text, label = 'Copiar' }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={`copy-btn ${copied ? 'copied' : ''}`}
      onClick={async () => {
        const ok = await copyText(text);
        if (!ok) return;
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }}
      aria-label={copied ? 'Copiado' : label}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      <span>{copied ? 'Copiado' : label}</span>
    </button>
  );
}

function WindowsWarningDemo() {
  const [expanded, setExpanded] = useState(false);
  const [launched, setLaunched] = useState(false);
  const activeStep = launched ? 4 : expanded ? 3 : 2;

  return (
    <div className="warn-demo">
      <div className="mock-badge">
        <span className="mock-dot" /> Vista simulada · Windows SmartScreen
      </div>

      <div className="smart-screen" role="group" aria-label="Simulación del aviso de Windows SmartScreen">
        <div className="smart-top">
          <span className="smart-shield">
            <ShieldAlert size={26} />
          </span>
          <div>
            <strong>Windows protegió tu PC</strong>
            <p>
              Microsoft Defender SmartScreen impidió que se iniciara una aplicación no reconocida.
              Ejecutar esta aplicación puede exponer tu PC a riesgos.
            </p>
          </div>
        </div>

        <div className={`smart-details ${expanded ? 'show' : ''}`}>
          <div>
            <span>Aplicación</span>
            <strong>Cognisphere Bot 0.1.0</strong>
          </div>
          <div>
            <span>Editor</span>
            <strong>Desconocido</strong>
          </div>
          <div>
            <span>Firma</span>
            <strong>Sin firmar (beta)</strong>
          </div>
        </div>

        {launched ? (
          <div className="demo-success" role="status">
            <CheckCircle2 size={16} /> Perfecto: se abrirá el asistente de instalación.
          </div>
        ) : null}

        <div className="smart-actions">
          <button type="button" className="ss-btn ghost" onClick={() => { setExpanded(false); setLaunched(false); }}>
            No ejecutar
          </button>
          {!expanded ? (
            <button type="button" className="ss-btn link pulse-target" onClick={() => setExpanded(true)}>
              Más información
            </button>
          ) : (
            <button
              type="button"
              className="ss-btn danger"
              onClick={() => setLaunched(true)}
            >
              Ejecutar de todas formas
            </button>
          )}
        </div>
      </div>

      <ol className="warn-steps" aria-label="Pasos para instalar en Windows">
        {[
          { n: 1, text: <>Abre el archivo <code>Cognisphere-Bot-0.1.0-x64-setup.exe</code> descargado.</> },
          { n: 2, text: <>Si sale la pantalla azul, pulsa <strong>Más información</strong>.</> },
          { n: 3, text: <>Aparecerá el botón <strong>Ejecutar de todas formas</strong>: púlsalo.</> },
          { n: 4, text: <>Sigue el asistente. La app se instala en tu usuario, sin administrador.</> },
        ].map((step) => (
          <li
            key={step.n}
            className={`${step.n === activeStep ? 'is-active' : ''} ${step.n < activeStep ? 'is-done' : ''}`}
          >
            <span>{step.n < activeStep ? <Check size={12} /> : step.n}</span>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="warn-tip">
        <MousePointerClick size={15} />
        <span>Prueba el simulador: pulsa primero «Más información» y después «Ejecutar de todas formas».</span>
      </div>
    </div>
  );
}

function MacWarningDemo() {
  const [opened, setOpened] = useState(false);
  const activeStep = opened ? 3 : 2;
  const command = 'xattr -dr com.apple.quarantine "/Applications/Cognisphere Bot.app"';

  return (
    <div className="warn-demo">
      <div className="mock-badge">
        <span className="mock-dot" /> Vista simulada · macOS Gatekeeper
      </div>

      <div className="mac-dialog" role="group" aria-label="Simulación del aviso de Gatekeeper de macOS">
        <div className="mac-dialog-bar">
          <span className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Seguridad de macOS</span>
        </div>
        <div className="mac-dialog-body">
          <span className="mac-dialog-icon">
            <ShieldAlert size={30} />
          </span>
          <div>
            <strong>No se puede abrir «Cognisphere Bot»</strong>
            <p>Apple no puede comprobar que no contenga software malicioso.</p>
          </div>
        </div>

        {opened ? (
          <div className="demo-success" role="status">
            <CheckCircle2 size={16} /> Perfecto: Cognisphere Bot se abrirá y quedará instalada.
          </div>
        ) : null}

        <div className="mac-dialog-actions">
          <button type="button" className="ss-btn ghost" onClick={() => setOpened(false)}>
            Cancelar
          </button>
          <button type="button" className="ss-btn primary-mac" onClick={() => setOpened(true)}>
            Abrir
          </button>
        </div>
      </div>

      <ol className="warn-steps" aria-label="Pasos para instalar en macOS">
        {[
          { n: 1, text: <>Abre el <code>.dmg</code> y arrastra <strong>Cognisphere Bot</strong> a Aplicaciones.</> },
          {
            n: 2,
            text: (
              <>
                Clic derecho sobre la app → <strong>Abrir</strong>. También sirve Ajustes del Sistema →
                Privacidad y seguridad → <strong>Abrir igualmente</strong>.
              </>
            ),
          },
          { n: 3, text: <>En el diálogo, pulsa <strong>Abrir</strong>. La app arrancará con normalidad.</> },
        ].map((step) => (
          <li
            key={step.n}
            className={`${step.n === activeStep ? 'is-active' : ''} ${step.n < activeStep ? 'is-done' : ''}`}
          >
            <span>{step.n < activeStep ? <Check size={12} /> : step.n}</span>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mac-terminal">
        <div className="mac-terminal-head">
          <span className="mini-kicker">
            <Terminal size={12} /> Si macOS la marca como dañada o no aparece «Abrir»
          </span>
          <CopyButton text={command} />
        </div>
        <code>{command}</code>
      </div>

      <div className="warn-tip">
        <MousePointerClick size={15} />
        <span>Solo la primera vez: macOS recuerda tu elección para las siguientes aperturas.</span>
      </div>
    </div>
  );
}

function LinuxWarningDemo() {
  const commands = [
    { label: 'Debian / Ubuntu (.deb)', cmd: 'sudo apt install ./Cognisphere-Bot-0.1.0-amd64.deb' },
    { label: 'Fedora / RHEL (.rpm)', cmd: 'sudo dnf install ./Cognisphere-Bot-0.1.0-x86_64.rpm' },
    {
      label: 'AppImage portable',
      cmd: 'chmod +x ./Cognisphere-Bot-0.1.0-amd64.AppImage && ./Cognisphere-Bot-0.1.0-amd64.AppImage',
    },
  ];

  return (
    <div className="warn-demo">
      <div className="mock-badge">
        <span className="mock-dot" /> Linux no muestra aviso de SmartScreen
      </div>

      <div className="linux-terminal" role="group" aria-label="Comandos de instalación para Linux">
        <div className="linux-terminal-bar">
          <span className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>terminal · instalar Cognisphere Bot</span>
        </div>
        <div className="linux-terminal-body">
          {commands.map((item) => (
            <div className="linux-cmd" key={item.label}>
              <div className="linux-cmd-head">
                <span>{item.label}</span>
                <CopyButton text={item.cmd} />
              </div>
              <code>
                <span className="c-dim">$</span> {item.cmd}
              </code>
            </div>
          ))}
        </div>
      </div>

      <div className="warn-tip">
        <Sparkles size={15} />
        <span>
          El .deb y el .rpm instalan dependencias del sistema; el AppImage es portable y no requiere
          instalación.
        </span>
      </div>
    </div>
  );
}

export function DownloadsSection() {
  const [platform, setPlatform] = useState('macos');
  const [resetKey, setResetKey] = useState(0);
  const data = PLATFORMS[platform];
  const Icon = data.icon;
  const activeIndex = PLATFORM_ORDER.indexOf(platform);

  return (
    <section className="section downloads" id="descargas">
      <div className="downloads-glow glow-a" aria-hidden="true" />
      <div className="downloads-glow glow-b" aria-hidden="true" />
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Descargas · v0.1.0</span>
          <h2>Instaladores listos para tu equipo.</h2>
          <p>
            Elige tu sistema y descarga. Como la beta aún no tiene certificados de firma de pago,
            Windows y macOS mostrarán un aviso: aquí tienes la pantalla exacta y el botón que debes
            pulsar para continuar.
          </p>
        </div>

        <div className="unsigned-banner reveal">
          <span className="unsigned-icon">
            <ShieldAlert size={19} />
          </span>
          <div>
            <strong>Beta sin firma de código</strong>
            <p>
              No es malware ni un error de descarga. En Windows verás SmartScreen →{' '}
              <strong>Más información</strong> → <strong>Ejecutar de todas formas</strong>. En macOS
              verás Gatekeeper → clic derecho → <strong>Abrir</strong>.
            </p>
          </div>
          <a href="#avisos" className="unsigned-link">
            Ver avisos <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="download-shell reveal reveal-scale">
          <div
            className="download-tabs"
            role="tablist"
            aria-label="Elegir sistema operativo"
            style={{ '--tab-index': activeIndex }}
          >
            <span className="download-tab-pill" aria-hidden="true" />
            {PLATFORM_ORDER.map((key) => {
              const item = PLATFORMS[key];
              const TabIcon = item.icon;
              const active = platform === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`download-tab ${active ? 'active' : ''}`}
                  onClick={() => setPlatform(key)}
                >
                  <TabIcon size={17} />
                  <span>{item.short}</span>
                  <span className="tab-badge">{item.badge}</span>
                </button>
              );
            })}
          </div>

          <div className="download-content" key={platform}>
            <div className="download-main">
              <div className="download-main-head">
                <span className={`download-big-icon accent-${data.accent}`}>
                  <Icon size={30} />
                </span>
                <div>
                  <span className="mini-kicker">Versión 0.1.0 · Beta</span>
                  <h3>{data.title}</h3>
                  <p>{data.subtitle}</p>
                </div>
              </div>

              <div className="download-meta-row">
                <span>
                  <ShieldCheck size={13} /> Compilado y verificado en CI
                </span>
                <span>
                  <Sparkles size={13} /> {data.requirement}
                </span>
              </div>

              <div className="download-list">
                {data.downloads.map((download) => (
                  <a
                    key={download.file}
                    className={`download-btn ${download.primary ? 'primary' : 'secondary'}`}
                    href={download.file}
                    download
                  >
                    <span className="download-btn-icon">
                      <Download size={18} />
                    </span>
                    <span className="download-btn-copy">
                      <strong>{download.label}</strong>
                      <span>{download.meta}</span>
                    </span>
                    <span className="download-btn-arrow" aria-hidden="true">
                      ↓
                    </span>
                  </a>
                ))}
              </div>

              <p className="download-note">{data.note}</p>

              <div className="download-checksum">
                <span>
                  <CheckCircle2 size={14} /> SHA-256 publicado con los instaladores y verificado en
                  el repositorio.
                </span>
              </div>
            </div>

            <div className="download-warning" id="avisos">
              <div className="warning-head">
                <span className="mini-kicker">
                  <ShieldAlert size={13} /> Aviso de instalación
                </span>
                <h3>Qué pantalla verás y qué pulsar</h3>
                <p>
                  {platform === 'windows'
                    ? 'SmartScreen protege tu PC ante ejecutables sin firmar. Es un aviso normal en una beta sin certificado.'
                    : platform === 'macos'
                      ? 'Gatekeeper avisa porque la app no está notarizada por Apple. Se abre una sola vez con este paso.'
                      : 'En Linux no hay aviso de SmartScreen; solo instala el paquete o ejecuta el AppImage.'}
                </p>
              </div>

              {platform === 'windows' ? <WindowsWarningDemo key={resetKey} /> : null}
              {platform === 'macos' ? <MacWarningDemo key={resetKey} /> : null}
              {platform === 'linux' ? <LinuxWarningDemo key={resetKey} /> : null}

              <button
                type="button"
                className="reset-demo"
                onClick={() => setResetKey((value) => value + 1)}
              >
                <RotateCcw size={13} /> Reiniciar guía
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
