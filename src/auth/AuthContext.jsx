import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { supabase, TERMS_VERSION } from '../lib/supabase';

const AuthContext = createContext(null);

const PROFILE_COLUMNS =
  'id,email,full_name,terms_accepted_at,terms_version,created_at,email_updates';
const handledCodes = new Set();

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function fetchProfileWithRetry(userId) {
  if (!supabase) return null;
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const { data, error } = await supabase
      .from('profiles')
      .select(PROFILE_COLUMNS)
      .eq('id', userId)
      .maybeSingle();
    if (!error && data) return data;
    if (error) lastError = error;
    if (attempt < 2) await wait(260);
  }
  if (lastError) throw lastError;
  return null;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileReloadKey, setProfileReloadKey] = useState(0);
  const [authModal, setAuthModal] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [oauthPending, setOauthPending] = useState(null);
  const mountedRef = useRef(true);

  const openAuth = useCallback((mode = 'signin') => {
    setAuthError(null);
    setAuthModal(mode);
  }, []);

  const closeAuth = useCallback(() => {
    setAuthError(null);
    setAuthModal(null);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  // ── Session + auth state ─────────────────────────────────────────────────
  useEffect(() => {
    mountedRef.current = true;
    if (!supabase) {
      setSessionChecked(true);
      return () => {
        mountedRef.current = false;
      };
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!mountedRef.current) return;
      setSession(nextSession ?? null);
      setSessionChecked(true);
      if (event === 'PASSWORD_RECOVERY') {
        setRecoveryMode(true);
        setAuthModal('new-password');
      }
      if (event === 'SIGNED_OUT') {
        setProfile(null);
        setAuthModal(null);
        setRecoveryMode(false);
        setOauthPending(null);
      }
    });

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mountedRef.current) return;
        setSession(data.session ?? null);
        setSessionChecked(true);
      })
      .catch(() => {
        if (!mountedRef.current) return;
        setSessionChecked(true);
      });

    return () => {
      mountedRef.current = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  // ── Handle OAuth / email confirmation / recovery callbacks ───────────────
  useEffect(() => {
    if (!supabase) return;
    const url = new URL(window.location.href);
    const path = url.pathname;
    const isCallback = path === '/auth/callback';
    const isRecovery = path === '/reset-password';
    if (!isCallback && !isRecovery) return;

    const cleanUrl = () => {
      window.history.replaceState({}, document.title, '/');
    };

    const errorDescription =
      url.searchParams.get('error_description') ||
      url.searchParams.get('error') ||
      new URLSearchParams(url.hash.replace(/^#/, '')).get('error_description');
    if (errorDescription) {
      if (mountedRef.current) {
        setAuthError(errorDescription.replace(/\+/g, ' '));
        setAuthModal('signin');
      }
      cleanUrl();
      return;
    }

    const code = url.searchParams.get('code');
    if (!code) {
      cleanUrl();
      return;
    }

    if (handledCodes.has(code)) {
      cleanUrl();
      return;
    }
    handledCodes.add(code);

    supabase.auth
      .exchangeCodeForSession(code)
      .then(({ data, error }) => {
        if (error) throw error;
        if (!mountedRef.current) return;
        setSession(data.session ?? null);
        if (isRecovery) {
          setRecoveryMode(true);
          setAuthModal('new-password');
        } else {
          setAuthModal(null);
        }
      })
      .catch((error) => {
        handledCodes.delete(code);
        if (!mountedRef.current) return;
        setAuthError(
          isRecovery
            ? 'This password reset link is invalid or has expired. Please request a new one.'
            : 'We could not complete sign-in. The link may have expired; please try again.',
        );
        setAuthModal(isRecovery ? 'forgot' : 'signin');
      })
      .finally(() => {
        cleanUrl();
      });
  }, []);

  // ── Profile ──────────────────────────────────────────────────────────────
  const userId = session?.user?.id ?? null;

  useEffect(() => {
    if (!supabase) return undefined;
    if (!userId) {
      setProfile(null);
      setProfileLoading(false);
      return undefined;
    }
    let cancelled = false;
    setProfileLoading(true);
    fetchProfileWithRetry(userId)
      .then((result) => {
        if (cancelled) return;
        setProfile(result);
        setProfileLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setProfile(null);
        setProfileLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [userId, profileReloadKey]);

  const signIn = useCallback(async (email, password) => {
    if (!supabase) throw new Error('Sign-in is not configured.');
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error) throw error;
    if (mountedRef.current) {
      setSession(data.session ?? null);
      setAuthError(null);
      setAuthModal(null);
    }
  }, []);

  const signUp = useCallback(async ({ fullName, email, password, emailUpdates = false }) => {
    if (!supabase) throw new Error('Sign-up is not configured.');
    const acceptedAt = new Date().toISOString();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: fullName.trim().slice(0, 80),
          terms_version: TERMS_VERSION,
          terms_accepted_at: acceptedAt,
          email_updates: Boolean(emailUpdates),
        },
      },
    });
    if (error) throw error;
    if (data.session) {
      if (mountedRef.current) {
        setSession(data.session);
        setAuthError(null);
        setAuthModal(null);
      }
      return { needsEmailConfirmation: false, email: email.trim().toLowerCase() };
    }
    return { needsEmailConfirmation: true, email: email.trim().toLowerCase() };
  }, []);

  const signInWithOAuth = useCallback(async (provider) => {
    if (!supabase) throw new Error('Sign-in is not configured.');
    setAuthError(null);
    setOauthPending(provider);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
      if (!data?.url) throw new Error('OAuth authorization URL is missing.');
      window.location.assign(data.url);
    } catch (error) {
      if (mountedRef.current) setOauthPending(null);
      throw error;
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined);
    } catch {
      await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined);
    }
    if (mountedRef.current) {
      setSession(null);
      setProfile(null);
      setAuthModal(null);
      setRecoveryMode(false);
    }
  }, []);

  const requestPasswordReset = useCallback(async (email) => {
    if (!supabase) throw new Error('Sign-in is not configured.');
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  }, []);

  const updatePassword = useCallback(async (password) => {
    if (!supabase) throw new Error('Sign-in is not configured.');
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    if (mountedRef.current) {
      setRecoveryMode(false);
      setAuthModal(null);
      setAuthError(null);
    }
  }, []);

  const acceptTerms = useCallback(async () => {
    if (!supabase || !userId) throw new Error('Sign-in is not configured.');
    const acceptedAt = new Date().toISOString();
    const { data, error } = await supabase
      .from('profiles')
      .update({ terms_accepted_at: acceptedAt, terms_version: TERMS_VERSION })
      .eq('id', userId)
      .select(PROFILE_COLUMNS)
      .single();
    if (error) throw error;
    if (mountedRef.current) setProfile(data);
  }, [userId]);

  const updateProfileName = useCallback(
    async (fullName) => {
      if (!supabase || !userId) throw new Error('Sign-in is not configured.');
      const clean = fullName.trim().slice(0, 80);
      if (!clean) throw new Error('Name cannot be empty.');
      const { data, error } = await supabase
        .from('profiles')
        .update({ full_name: clean })
        .eq('id', userId)
        .select(PROFILE_COLUMNS)
        .single();
      if (error) throw error;
      if (mountedRef.current) setProfile(data);
    },
    [userId],
  );

  const updateEmailUpdates = useCallback(
    async (enabled) => {
      if (!supabase || !userId) throw new Error('Sign-in is not configured.');
      const { data, error } = await supabase
        .from('profiles')
        .update({ email_updates: Boolean(enabled) })
        .eq('id', userId)
        .select(PROFILE_COLUMNS)
        .single();
      if (error) throw error;
      if (mountedRef.current) setProfile(data);
    },
    [userId],
  );

  const refreshProfile = useCallback(() => setProfileReloadKey((key) => key + 1), []);

  const value = useMemo(
    () => ({
      configured: Boolean(supabase),
      session,
      user: session?.user ?? null,
      sessionChecked,
      profile,
      profileLoading,
      needsTerms: Boolean(
        session?.user &&
          profile &&
          (!profile.terms_accepted_at || profile.terms_version !== TERMS_VERSION),
      ),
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
      refreshProfile,
    }),
    [
      session,
      sessionChecked,
      profile,
      profileLoading,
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
      refreshProfile,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
