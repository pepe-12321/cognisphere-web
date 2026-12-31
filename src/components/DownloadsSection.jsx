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
    title: 'Cognisphere Bot for macOS',
    subtitle: 'One DMG that works on both Apple Silicon and Intel Macs.',
    requirement: 'macOS 10.15 or later · x86_64 + arm64',
    icon: AppleLogo,
    accent: 'blue',
    downloads: [
      {
        label: 'Download universal DMG',
        file: '/downloads/Cognisphere-Bot-0.1.1-universal.dmg',
        meta: 'DMG · 6.4 MB',
        primary: true,
      },
    ],
    note: 'Open the DMG, drag Cognisphere Bot to Applications and eject the image.',
  },
  windows: {
    label: 'Windows',
    short: 'Windows',
    badge: 'x64',
    title: 'Cognisphere Bot for Windows',
    subtitle: 'Per-user install, no administrator permissions required.',
    requirement: 'Windows 10 or 11 · 64-bit',
    icon: WindowsLogo,
    accent: 'cyan',
    downloads: [
      {
        label: 'Download .exe installer',
        file: '/downloads/Cognisphere-Bot-0.1.1-x64-setup.exe',
        meta: 'NSIS · 2.5 MB',
        primary: true,
      },
      {
        label: 'Download .msi package',
        file: '/downloads/Cognisphere-Bot-0.1.1-x64.msi',
        meta: 'MSI · 3.3 MB',
        primary: false,
      },
    ],
    note: 'The .exe is the recommended option; use the .msi if you prefer Windows Installer or a managed deployment.',
  },
  linux: {
    label: 'Linux',
    short: 'Linux',
    badge: 'x64',
    title: 'Cognisphere Bot for Linux',
    subtitle: 'Native packages for Debian/Ubuntu, Fedora/RHEL and a portable AppImage.',
    requirement: 'Linux x86_64 · desktop environment with WebKitGTK 4.1',
    icon: LinuxLogo,
    accent: 'amber',
    downloads: [
      {
        label: 'Download .deb package',
        file: '/downloads/Cognisphere-Bot-0.1.1-amd64.deb',
        meta: 'Debian / Ubuntu · 4.1 MB',
        primary: true,
      },
      {
        label: 'Download .rpm package',
        file: '/downloads/Cognisphere-Bot-0.1.1-x86_64.rpm',
        meta: 'Fedora / RHEL · 4.1 MB',
        primary: false,
      },
      {
        label: 'Download AppImage',
        file: '/downloads/Cognisphere-Bot-0.1.1-amd64.AppImage',
        meta: 'Portable · 79 MB',
        primary: false,
      },
    ],
    note: 'The AppImage only needs execute permission: chmod +x and double-click.',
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

function CopyButton({ text, label = 'Copy' }) {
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
      aria-label={copied ? 'Copied' : label}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      <span>{copied ? 'Copied' : label}</span>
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
        <span className="mock-dot" /> Simulated view · Windows SmartScreen
      </div>

      <div className="smart-screen" role="group" aria-label="Windows SmartScreen warning simulation">
        <div className="smart-top">
          <span className="smart-shield">
            <ShieldAlert size={26} />
          </span>
          <div>
            <strong>Windows protected your PC</strong>
            <p>
              Microsoft Defender SmartScreen prevented an unrecognized app from starting. Running
              this app might put your PC at risk.
            </p>
          </div>
        </div>

        <div className={`smart-details ${expanded ? 'show' : ''}`}>
          <div>
            <span>App</span>
            <strong>Cognisphere Bot 0.1.1</strong>
          </div>
          <div>
            <span>Publisher</span>
            <strong>Unknown publisher</strong>
          </div>
          <div>
            <span>Signature</span>
            <strong>Unsigned (beta)</strong>
          </div>
        </div>

        {launched ? (
          <div className="demo-success" role="status">
            <CheckCircle2 size={16} /> Perfect: the installer wizard will open now.
          </div>
        ) : null}

        <div className="smart-actions">
          <button type="button" className="ss-btn ghost" onClick={() => { setExpanded(false); setLaunched(false); }}>
            Don&apos;t run
          </button>
          {!expanded ? (
            <button type="button" className="ss-btn link pulse-target" onClick={() => setExpanded(true)}>
              More info
            </button>
          ) : (
            <button
              type="button"
              className="ss-btn danger"
              onClick={() => setLaunched(true)}
            >
              Run anyway
            </button>
          )}
        </div>
      </div>

      <ol className="warn-steps" aria-label="Steps to install on Windows">
        {[
          { n: 1, text: <>Open the downloaded <code>Cognisphere-Bot-0.1.1-x64-setup.exe</code> file.</> },
          { n: 2, text: <>If the blue screen appears, click <strong>More info</strong>.</> },
          { n: 3, text: <>The <strong>Run anyway</strong> button appears: click it.</> },
          { n: 4, text: <>Follow the wizard. The app installs for your user, with no administrator required.</> },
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
        <span>Try the simulator: click “More info” first and then “Run anyway”.</span>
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
        <span className="mock-dot" /> Simulated view · macOS Gatekeeper
      </div>

      <div className="mac-dialog" role="group" aria-label="macOS Gatekeeper warning simulation">
        <div className="mac-dialog-bar">
          <span className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>macOS Security</span>
        </div>
        <div className="mac-dialog-body">
          <span className="mac-dialog-icon">
            <ShieldAlert size={30} />
          </span>
          <div>
            <strong>“Cognisphere Bot” cannot be opened</strong>
            <p>Apple cannot check it for malicious software.</p>
          </div>
        </div>

        {opened ? (
          <div className="demo-success" role="status">
            <CheckCircle2 size={16} /> Perfect: Cognisphere Bot will open and stay installed.
          </div>
        ) : null}

        <div className="mac-dialog-actions">
          <button type="button" className="ss-btn ghost" onClick={() => setOpened(false)}>
            Cancel
          </button>
          <button type="button" className="ss-btn primary-mac" onClick={() => setOpened(true)}>
            Open
          </button>
        </div>
      </div>

      <ol className="warn-steps" aria-label="Steps to install on macOS">
        {[
          { n: 1, text: <>Open the <code>.dmg</code> and drag <strong>Cognisphere Bot</strong> to Applications.</> },
          {
            n: 2,
            text: (
              <>
                Right-click the app → <strong>Open</strong>. System Settings → Privacy &amp; Security
                → <strong>Open Anyway</strong> also works.
              </>
            ),
          },
          { n: 3, text: <>In the dialog, click <strong>Open</strong>. The app will launch normally.</> },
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
            <Terminal size={12} /> If macOS says the app is damaged or “Open” doesn&apos;t appear
          </span>
          <CopyButton text={command} />
        </div>
        <code>{command}</code>
      </div>

      <div className="warn-tip">
        <MousePointerClick size={15} />
        <span>First time only: macOS remembers your choice for future launches.</span>
      </div>
    </div>
  );
}

function LinuxWarningDemo() {
  const commands = [
    { label: 'Debian / Ubuntu (.deb)', cmd: 'sudo apt install ./Cognisphere-Bot-0.1.1-amd64.deb' },
    { label: 'Fedora / RHEL (.rpm)', cmd: 'sudo dnf install ./Cognisphere-Bot-0.1.1-x86_64.rpm' },
    {
      label: 'Portable AppImage',
      cmd: 'chmod +x ./Cognisphere-Bot-0.1.1-amd64.AppImage && ./Cognisphere-Bot-0.1.1-amd64.AppImage',
    },
  ];

  return (
    <div className="warn-demo">
      <div className="mock-badge">
        <span className="mock-dot" /> Linux does not show a SmartScreen warning
      </div>

      <div className="linux-terminal" role="group" aria-label="Linux installation commands">
        <div className="linux-terminal-bar">
          <span className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>terminal · install Cognisphere Bot</span>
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
          The .deb and .rpm install system dependencies; the AppImage is portable and needs no
          installation.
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
    <section className="section downloads" id="downloads">
      <div className="downloads-glow glow-a" aria-hidden="true" />
      <div className="downloads-glow glow-b" aria-hidden="true" />
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Downloads · v0.1.1</span>
          <h2>Installers ready for your machine.</h2>
          <p>
            Pick your system and download. Because the beta does not have paid code-signing
            certificates yet, Windows and macOS will show a warning: here is the exact screen and
            the button to click to continue.
          </p>
        </div>

        <div className="unsigned-banner reveal">
          <span className="unsigned-icon">
            <ShieldAlert size={19} />
          </span>
          <div>
            <strong>Beta without code signing</strong>
            <p>
              This is not malware or a download error. On Windows you&apos;ll see SmartScreen →{' '}
              <strong>More info</strong> → <strong>Run anyway</strong>. On macOS you&apos;ll see
              Gatekeeper → right-click → <strong>Open</strong>.
            </p>
          </div>
          <a href="#warnings" className="unsigned-link">
            See warnings <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="download-shell reveal reveal-scale">
          <div
            className="download-tabs"
            role="tablist"
            aria-label="Choose operating system"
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
                  <span className="mini-kicker">Version 0.1.1 · Beta</span>
                  <h3>{data.title}</h3>
                  <p>{data.subtitle}</p>
                </div>
              </div>

              <div className="download-meta-row">
                <span>
                  <ShieldCheck size={13} /> Built and verified in CI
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
                  <CheckCircle2 size={14} /> SHA-256 published with the installers and verified in
                  the repository.
                </span>
              </div>
            </div>

            <div className="download-warning" id="warnings">
              <div className="warning-head">
                <span className="mini-kicker">
                  <ShieldAlert size={13} /> Installation warning
                </span>
                <h3>What screen you&apos;ll see and what to click</h3>
                <p>
                  {platform === 'windows'
                    ? 'SmartScreen protects your PC from unsigned executables. This is a normal warning for a beta without a certificate.'
                    : platform === 'macos'
                      ? 'Gatekeeper warns because the app is not notarized by Apple. You open it once with this step.'
                      : 'Linux has no SmartScreen warning; just install the package or run the AppImage.'}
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
                <RotateCcw size={13} /> Reset guide
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
