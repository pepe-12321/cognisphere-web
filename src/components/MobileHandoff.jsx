import { useState } from 'react';
import { ArrowRight, Check, Download, Mail, MonitorSmartphone, ShieldCheck, Smartphone } from 'lucide-react';
import { supabase } from '../lib/supabase';
import {
  buildWaitlistPayload,
  isValidEmail,
  isMobileDevice,
  normalizeEmail,
  waitlistErrorMessage,
} from '../lib/site';

export function MobileHandoff() {
  const [mobile] = useState(() => isMobileDevice());
  const [email, setEmail] = useState('');
  const [productUpdates, setProductUpdates] = useState(false);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  if (!mobile) return null;

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'loading' || status === 'done') return;
    if (!isValidEmail(email)) {
      setStatus('error');
      setMessage('Enter a valid email address.');
      return;
    }
    if (!supabase) {
      setStatus('error');
      setMessage('Signups are not configured on this deployment.');
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      const payload = buildWaitlistPayload({ email, productUpdates, source: 'mobile' });
      const { error } = await supabase.from('waitlist').insert(payload);
      if (error) {
        setStatus(error.code === '23505' ? 'done' : 'error');
        setMessage(waitlistErrorMessage(error));
        return;
      }
      setStatus('done');
      setMessage("You're on the list. We'll email you the desktop download link.");
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Could not save your email.');
    }
  };

  return (
    <section className="mobile-handoff" id="mobile-handoff" aria-label="Desktop download for mobile visitors">
      <div className="container">
        <div className="mobile-handoff-card">
          <div className="mobile-handoff-copy">
            <span className="eyebrow-pill">
              <Smartphone size={12} /> You&apos;re on mobile
            </span>
            <h2>Cognisphere Bot is a desktop app.</h2>
            <p>
              Keep your agents, chats and keys on your computer. Leave your email and we&apos;ll send
              the Windows, macOS and Linux download link for your desktop.
            </p>
            <ul className="mobile-handoff-points">
              <li>
                <ShieldCheck size={14} /> Local-first &amp; encrypted on your device
              </li>
              <li>
                <MonitorSmartphone size={14} /> Bring your own keys · open source MIT
              </li>
            </ul>
          </div>
          <form className="mobile-handoff-form" onSubmit={submit}>
            {status === 'done' ? (
              <div className="mobile-handoff-success" role="status">
                <Check size={18} />
                <div>
                  <strong>You&apos;re on the list</strong>
                  <span>{message}</span>
                </div>
              </div>
            ) : (
              <>
                <label htmlFor="mobile-waitlist-email">Email for the desktop download link</label>
                <div className="mobile-handoff-input-row">
                  <span className="mobile-handoff-input-icon" aria-hidden="true">
                    <Mail size={15} />
                  </span>
                  <input
                    id="mobile-waitlist-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(normalizeEmail(event.target.value))}
                    placeholder="you@example.com"
                    aria-invalid={status === 'error'}
                    aria-describedby={message ? 'mobile-waitlist-message' : undefined}
                  />
                  <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Saving…' : 'Send link'}
                    <ArrowRight size={15} />
                  </button>
                </div>
                <label className="mobile-handoff-optin">
                  <input
                    type="checkbox"
                    checked={productUpdates}
                    onChange={(event) => setProductUpdates(event.target.checked)}
                  />
                  <span>
                    Also email me occasional product updates. Unchecked by default; you can turn this
                    off anytime in your account.
                  </span>
                </label>
              </>
            )}
            {message && status !== 'done' ? (
              <p id="mobile-waitlist-message" className="mobile-handoff-error" role="alert">
                {message}
              </p>
            ) : null}
            <div className="mobile-handoff-actions">
              <a className="btn btn-secondary btn-sm" href="#downloads">
                <Download size={14} />
                View installers anyway
              </a>
              <a className="btn btn-ghost btn-sm" href="cognisphere://">
                I already have the app
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
