export const WAITLIST_SOURCES = ['mobile', 'web'];

export function normalizeEmail(value) {
  return String(value ?? '').trim().toLowerCase();
}

export function isValidEmail(value) {
  const email = normalizeEmail(value);
  if (email.length < 5 || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isMobileDevice({
  userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
  maxTouchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0,
  width = typeof window !== 'undefined' ? window.innerWidth || 1280 : 1280,
} = {}) {
  const ua = String(userAgent || '');
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(ua);
  const coarseSmall = width > 0 && width <= 820 && maxTouchPoints > 0;
  return mobileUa || coarseSmall;
}

export function buildWaitlistPayload({ email, productUpdates = false, source = 'mobile' }) {
  const clean = normalizeEmail(email);
  if (!isValidEmail(clean)) {
    throw new Error('Enter a valid email address.');
  }
  return {
    email: clean,
    source: WAITLIST_SOURCES.includes(source) ? source : 'web',
    product_updates: Boolean(productUpdates),
  };
}

export function waitlistErrorMessage(error) {
  const code = error?.code ? String(error.code) : '';
  const message = String(error?.message ?? '');
  if (code === '23505' || /duplicate key|unique/i.test(message)) {
    return "You're already on the list — we'll be in touch.";
  }
  if (code === '23514' || /violates check constraint/i.test(message)) {
    return 'Enter a valid email address.';
  }
  if (/row-level security|permission denied/i.test(message)) {
    return 'Signups are temporarily unavailable. Please try again later.';
  }
  return 'Could not save your email. Please try again in a moment.';
}
