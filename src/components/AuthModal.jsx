import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Github,
  Loader2,
  Lock,
  LogOut,
  Mail,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { TERMS_VERSION } from '../lib/supabase';

function GoogleIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.87-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.12-6.73-4.97H1.27v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.27a7.2 7.2 0 0 1 0-4.54V6.64H1.27a12 12 0 0 0 0 10.72l4-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.27 6.64l4 3.09C6.22 6.88 8.87 4.76 12 4.76Z"
      />
    </svg>
  );
}

function friendlyError(error) {
  const message = error?.message || String(error || 'Something went wrong.');
  if (/invalid login credentials/i.test(message)) return 'Incorrect email or password.';
  if (/user already registered|already been registered/i.test(message)) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (/password should be at least/i.test(message)) {
    return 'Password is too short. Use at least 8 characters.';
  }
  if (/email not confirmed/i.test(message)) {
    return 'Please confirm your email before signing in.';
  }
  if (/rate limit|too many/i.test(message)) {
    return 'Too many attempts. Please wait a minute and try again.';
  }
  if (/invalid.*email/i.test(message)) return 'Enter a valid email address.';
  return message;
}

function TermsCheckbox({ checked, onChange }) {
  return (
    <label className="auth-check">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>
        I agree to the{' '}
        <a href="/terms" target="_blank" rel="noreferrer">
          Terms of Service
        </a>{' '}
        (v{TERMS_VERSION}) and{' '}
        <a href="/privacy" target="_blank" rel="noreferrer">
          Privacy Policy
        </a>
        .
      </span>
    </label>
  );
}

function EmailUpdatesCheckbox({ checked, onChange, children }) {
  return (
    <label className="auth-check auth-check-soft">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>
        {children || 'Email me product updates and release news. You can unsubscribe at any time.'}
      </span>
    </label>
  );
}

export function AuthModal() {
  const {
    configured,
    user,
    profile,
    profileLoading,
    needsTerms,
    authModal,
    authError,
    recoveryMode,
    oauthPending,
    openAuth,
    closeAuth,
    clearAuthError,
    signIn,
    signUp,
    signInWithOAuth,
    signOut,
    requestPasswordReset,
    updatePassword,
    acceptTerms,
    updateProfileName,
    updateEmailUpdates,
  } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [termsGateChecked, setTermsGateChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [infoMessage, setInfoMessage] = useState(null);
  const [savedMessage, setSavedMessage] = useState(null);

  const view = needsTerms
    ? 'terms'
    : recoveryMode && authModal === 'new-password'
      ? 'new-password'
      : authModal;
  const visible = Boolean(view);

  // Reset transient form state when switching views.
  useEffect(() => {
    setFormError(null);
    setInfoMessage(null);
    setSavedMessage(null);
    setShowPassword(false);
    setConfirmPassword('');
    setPassword('');
    setTermsGateChecked(false);
    if (view === 'signup') {
      setAgreeTerms(false);
      setEmailUpdates(false);
    }
    if (view === 'account') {
      setFullName(profile?.full_name ?? '');
      setEmailUpdates(profile?.email_updates !== false);
    }
    if (view !== 'account') {
      setFullName('');
      setEmail('');
    }
  }, [view]);

  useEffect(() => {
    if (view !== 'account' || !profile) return;
    setFullName(profile.full_name ?? '');
    setEmailUpdates(profile.email_updates !== false);
  }, [view, profile]);

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (needsTerms || view === 'new-password') return;
      closeAuth();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, needsTerms, view, closeAuth]);

  if (!configured || !visible) return null;

  const errorMessage = formError || authError;
  const requiresLock = needsTerms || view === 'new-password';

  const resetMessages = () => {
    setFormError(null);
    setInfoMessage(null);
    setSavedMessage(null);
    clearAuthError();
  };

  const switchMode = (mode) => {
    resetMessages();
    openAuth(mode);
  };

  const handleBackdrop = (event) => {
    if (event.target !== event.currentTarget) return;
    if (requiresLock) return;
    closeAuth();
  };

  const handleOAuth = async (provider) => {
    resetMessages();
    try {
      await signInWithOAuth(provider);
    } catch (error) {
      setFormError(friendlyError(error));
    }
  };

  const handleSignIn = async (event) => {
    event.preventDefault();
    resetMessages();
    if (!email.trim() || !password) {
      setFormError('Enter your email and password.');
      return;
    }
    setSubmitting(true);
    try {
      await signIn(email, password);
    } catch (error) {
      setFormError(friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignUp = async (event) => {
    event.preventDefault();
    resetMessages();
    if (!fullName.trim()) {
      setFormError('Enter your name.');
      return;
    }
    if (!email.trim()) {
      setFormError('Enter your email.');
      return;
    }
    if (password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }
    if (!agreeTerms) {
      setFormError('Please accept the Terms and Privacy Policy to create your account.');
      return;
    }
    setSubmitting(true);
    try {
      const result = await signUp({ fullName, email, password, emailUpdates });
      if (result.needsEmailConfirmation) {
        setInfoMessage(
          `Almost there! Check ${result.email} for a confirmation link, then sign in.`,
        );
      }
    } catch (error) {
      setFormError(friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async (event) => {
    event.preventDefault();
    resetMessages();
    if (!email.trim()) {
      setFormError('Enter your email address.');
      return;
    }
    setSubmitting(true);
    try {
      await requestPasswordReset(email);
      setInfoMessage('If an account exists for that email, we sent a password reset link.');
    } catch (error) {
      setFormError(friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewPassword = async (event) => {
    event.preventDefault();
    resetMessages();
    if (password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      await updatePassword(password);
    } catch (error) {
      setFormError(friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleAcceptTerms = async (event) => {
    event.preventDefault();
    resetMessages();
    if (!termsGateChecked) {
      setFormError('Please accept the Terms and Privacy Policy to continue.');
      return;
    }
    setSubmitting(true);
    try {
      await acceptTerms();
    } catch (error) {
      setFormError(friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveAccount = async (event) => {
    event.preventDefault();
    resetMessages();
    setSubmitting(true);
    try {
      await updateProfileName(fullName);
      await updateEmailUpdates(emailUpdates);
      setSavedMessage('Your account has been updated.');
    } catch (error) {
      setFormError(friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const dismiss = () => {
    if (requiresLock) return;
    resetMessages();
    closeAuth();
  };

  const provider = (user?.app_metadata?.provider ?? 'email').toString();
  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'your account';

  return (
    <div className="auth-overlay" onMouseDown={handleBackdrop}>
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <button
          type="button"
          className="auth-close"
          onClick={dismiss}
          aria-label="Close"
          disabled={requiresLock}
          hidden={requiresLock}
        >
          <X size={18} />
        </button>

        <div className="auth-modal-brand">
          <span className="auth-modal-logo">
            <ShieldCheck size={17} />
          </span>
          <span>Cognisphere Bot</span>
        </div>

        {/* ── Terms gate (OAuth first login or updated terms) ─────────────── */}
        {view === 'terms' ? (
          <form className="auth-form" onSubmit={handleAcceptTerms}>
            <div className="auth-head">
              <h2 id="auth-modal-title">Accept the Terms to continue</h2>
              <p>
                {profile?.full_name ? `Hi ${profile.full_name.split(' ')[0]}, ` : ''}
                before using Cognisphere Bot, accept the latest Terms of Service (v{TERMS_VERSION})
                and Privacy Policy.
              </p>
            </div>
            <div className="auth-legal-box">
              <p>
                <strong>Short version:</strong> your chats and workspace stay on your device.
                Supabase stores only your account and minimal profile. AI requests go to providers
                you configure with your own keys. You can opt out of product emails at any time.
              </p>
              <p>
                <a href="/terms" target="_blank" rel="noreferrer">
                  Read Terms of Service
                </a>{' '}
                ·{' '}
                <a href="/privacy" target="_blank" rel="noreferrer">
                  Read Privacy Policy
                </a>
              </p>
            </div>
            <TermsCheckbox checked={termsGateChecked} onChange={setTermsGateChecked} />
            {errorMessage ? <p className="auth-error">{errorMessage}</p> : null}
            <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
              {submitting ? <Loader2 size={16} className="auth-spin" /> : null}
              Accept and continue
            </button>
            <button
              type="button"
              className="auth-link auth-link-center"
              onClick={() => void signOut()}
            >
              Sign out
            </button>
          </form>
        ) : null}

        {/* ── New password (recovery callback) ────────────────────────────── */}
        {view === 'new-password' ? (
          <form className="auth-form" onSubmit={handleNewPassword}>
            <div className="auth-head">
              <h2 id="auth-modal-title">Choose a new password</h2>
              <p>Enter a new password for your Cognisphere account.</p>
            </div>
            <label className="auth-field">
              <span>New password</span>
              <span className="auth-input-wrap">
                <Lock size={15} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  placeholder="At least 8 characters"
                  autoFocus
                />
                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </span>
            </label>
            <label className="auth-field">
              <span>Confirm new password</span>
              <span className="auth-input-wrap">
                <Lock size={15} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  placeholder="Repeat your password"
                />
              </span>
            </label>
            {errorMessage ? <p className="auth-error">{errorMessage}</p> : null}
            <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
              {submitting ? <Loader2 size={16} className="auth-spin" /> : null}
              Update password
            </button>
          </form>
        ) : null}

        {/* ── Account view ────────────────────────────────────────────────── */}
        {view === 'account' && user ? (
          <form className="auth-form" onSubmit={handleSaveAccount}>
            <div className="auth-head">
              <h2 id="auth-modal-title">Your account</h2>
              <p>
                Signed in as <strong>{user.email}</strong>{' '}
                <span className="auth-provider-pill">{provider}</span>
              </p>
            </div>
            <div className="auth-account-banner">
              <span className="auth-account-avatar">
                {(profile?.full_name || user.email || 'C').trim().slice(0, 1).toUpperCase()}
              </span>
              <div>
                <strong>{profileLoading ? 'Cargando perfil…' : displayName}</strong>
                <span>
                  {profileLoading
                    ? 'Un momento, estamos cargando tu perfil.'
                    : 'Use this same account in the Cognisphere Bot desktop app.'}
                </span>
              </div>
            </div>
            <label className="auth-field">
              <span>Full name</span>
              <span className="auth-input-wrap">
                <User size={15} />
                <input
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Your name"
                  disabled={profileLoading}
                />
              </span>
            </label>
            <label className="auth-field">
              <span>Email</span>
              <span className="auth-input-wrap auth-input-readonly">
                <Mail size={15} />
                <input type="email" value={user.email ?? ''} readOnly />
              </span>
            </label>
            <EmailUpdatesCheckbox checked={emailUpdates} onChange={setEmailUpdates}>
              Email me product updates and release news. Optional and unchecked by default; you can unsubscribe in one click here at any time.
            </EmailUpdatesCheckbox>
            {savedMessage ? (
              <p className="auth-success">
                <CheckCircle2 size={15} /> {savedMessage}
              </p>
            ) : null}
            {errorMessage ? <p className="auth-error">{errorMessage}</p> : null}
            <div className="auth-account-actions">
              <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
                {submitting ? <Loader2 size={16} className="auth-spin" /> : null}
                Save changes
              </button>
              <button
                type="button"
                className="btn btn-secondary auth-signout"
                onClick={() => void signOut()}
              >
                <LogOut size={15} /> Sign out
              </button>
            </div>
            <p className="auth-footnote">
              Need to reset your password? Sign out and use “Forgot password?” on the sign-in
              screen.
            </p>
          </form>
        ) : null}

        {/* ── Forgot password ─────────────────────────────────────────────── */}
        {view === 'forgot' ? (
          <form className="auth-form" onSubmit={handleForgot}>
            <div className="auth-head">
              <h2 id="auth-modal-title">Reset your password</h2>
              <p>Enter your email and we&apos;ll send you a link to choose a new password.</p>
            </div>
            <label className="auth-field">
              <span>Email</span>
              <span className="auth-input-wrap">
                <Mail size={15} />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  placeholder="you@example.com"
                  autoFocus
                />
              </span>
            </label>
            {infoMessage ? (
              <p className="auth-success">
                <CheckCircle2 size={15} /> {infoMessage}
              </p>
            ) : null}
            {errorMessage ? <p className="auth-error">{errorMessage}</p> : null}
            <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
              {submitting ? <Loader2 size={16} className="auth-spin" /> : null}
              Send reset link
            </button>
            <button type="button" className="auth-link auth-link-center" onClick={() => switchMode('signin')}>
              Back to sign in
            </button>
          </form>
        ) : null}

        {/* ── Sign in / Sign up ───────────────────────────────────────────── */}
        {(view === 'signin' || view === 'signup') && !user ? (
          <>
            <div className="auth-head">
              <h2 id="auth-modal-title">
                {view === 'signup' ? 'Create your Cognisphere account' : 'Welcome back'}
              </h2>
              <p>
                {view === 'signup'
                  ? 'Sign up on the web, then use the same account in the desktop app.'
                  : 'Sign in to your Cognisphere account to manage updates and use the same account in the desktop app.'}
              </p>
            </div>

            <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
              <button
                type="button"
                role="tab"
                aria-selected={view === 'signin'}
                className={view === 'signin' ? 'active' : ''}
                onClick={() => switchMode('signin')}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'signup'}
                className={view === 'signup' ? 'active' : ''}
                onClick={() => switchMode('signup')}
              >
                Create account
              </button>
            </div>

            <div className="auth-oauth-row">
              <button
                type="button"
                className="auth-oauth-btn"
                onClick={() => void handleOAuth('google')}
                disabled={Boolean(oauthPending) || submitting}
              >
                {oauthPending === 'google' ? (
                  <Loader2 size={16} className="auth-spin" />
                ) : (
                  <GoogleIcon size={16} />
                )}
                Continue with Google
              </button>
              <button
                type="button"
                className="auth-oauth-btn"
                onClick={() => void handleOAuth('github')}
                disabled={Boolean(oauthPending) || submitting}
              >
                {oauthPending === 'github' ? (
                  <Loader2 size={16} className="auth-spin" />
                ) : (
                  <Github size={16} />
                )}
                Continue with GitHub
              </button>
            </div>

            <div className="auth-divider">
              <span>or continue with email</span>
            </div>

            <form
              className="auth-form"
              onSubmit={view === 'signup' ? handleSignUp : handleSignIn}
            >
              {view === 'signup' ? (
                <label className="auth-field">
                  <span>Full name</span>
                  <span className="auth-input-wrap">
                    <User size={15} />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      autoComplete="name"
                      maxLength={80}
                      placeholder="Your name"
                      autoFocus
                    />
                  </span>
                </label>
              ) : null}

              <label className="auth-field">
                <span>Email</span>
                <span className="auth-input-wrap">
                  <Mail size={15} />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                    autoFocus={view === 'signin'}
                  />
                </span>
              </label>

              <label className="auth-field">
                <span>Password</span>
                <span className="auth-input-wrap">
                  <Lock size={15} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete={view === 'signup' ? 'new-password' : 'current-password'}
                    minLength={view === 'signup' ? 8 : undefined}
                    placeholder={view === 'signup' ? 'At least 8 characters' : 'Your password'}
                  />
                  <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </span>
              </label>

              {view === 'signup' ? (
                <>
                  <label className="auth-field">
                    <span>Confirm password</span>
                    <span className="auth-input-wrap">
                      <Lock size={15} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        autoComplete="new-password"
                        minLength={8}
                        placeholder="Repeat your password"
                      />
                    </span>
                  </label>
                  <TermsCheckbox checked={agreeTerms} onChange={setAgreeTerms} />
                  <EmailUpdatesCheckbox checked={emailUpdates} onChange={setEmailUpdates} />
                </>
              ) : null}

              {infoMessage ? (
                <p className="auth-success">
                  <CheckCircle2 size={15} /> {infoMessage}
                </p>
              ) : null}
              {errorMessage ? <p className="auth-error">{errorMessage}</p> : null}

              <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
                {submitting ? <Loader2 size={16} className="auth-spin" /> : null}
                {view === 'signup' ? 'Create account' : 'Sign in'}
              </button>

              {view === 'signin' ? (
                <button
                  type="button"
                  className="auth-link auth-link-center"
                  onClick={() => switchMode('forgot')}
                >
                  Forgot password?
                </button>
              ) : null}
            </form>
          </>
        ) : null}
      </div>
    </div>
  );
}
