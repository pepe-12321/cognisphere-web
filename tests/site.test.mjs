import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWaitlistPayload,
  isMobileDevice,
  isValidEmail,
  normalizeEmail,
  waitlistErrorMessage,
} from '../src/lib/site.js';

test('normaliza y valida emails', () => {
  assert.equal(normalizeEmail('  User@Example.COM '), 'user@example.com');
  assert.equal(isValidEmail('user@example.com'), true);
  assert.equal(isValidEmail('bad@'), false);
  assert.equal(isValidEmail('a b@example.com'), false);
  assert.equal(isValidEmail(''), false);
});

test('detecta dispositivos móviles por UA o viewport táctil', () => {
  assert.equal(isMobileDevice({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)', width: 1200, maxTouchPoints: 0 }), true);
  assert.equal(isMobileDevice({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64)', width: 390, maxTouchPoints: 5 }), true);
  assert.equal(isMobileDevice({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64)', width: 1440, maxTouchPoints: 0 }), false);
});

test('construye payload de waitlist con opt-in explícito', () => {
  const payload = buildWaitlistPayload({ email: ' User@Example.com ', productUpdates: false, source: 'mobile' });
  assert.deepEqual(payload, { email: 'user@example.com', source: 'mobile', product_updates: false });
  assert.equal(buildWaitlistPayload({ email: 'a@b.co' }).product_updates, false);
  assert.throws(() => buildWaitlistPayload({ email: 'nope' }), /valid email/);
});

test('mapea errores de Supabase a mensajes claros', () => {
  assert.match(waitlistErrorMessage({ code: '23505' }), /already on the list/);
  assert.match(waitlistErrorMessage({ code: '23514' }), /valid email/);
  assert.match(waitlistErrorMessage({ message: 'permission denied' }), /temporarily unavailable/);
});
