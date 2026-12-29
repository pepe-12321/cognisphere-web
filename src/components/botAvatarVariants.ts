/**
 * Catálogo de mascotas (avatares de bots) de Cognisphere.
 *
 * Cada variante combina una forma orgánica con un color plano vibrante.
 * Los avatares se dibujan con SVG puro en `BotAvatar.tsx`; este archivo es la
 * única fuente de verdad para formas, colores y selección aleatoria.
 */

export type BotShape =
  | 'circle'
  | 'blob'
  | 'cloud'
  | 'hex'
  | 'drop'
  | 'squircle'
  | 'bean'
  | 'flower'
  | 'gem'
  | 'pebble'
  | 'arch'
  | 'pill'
  | 'shield'
  | 'star'
  | 'egg'
  | 'pentagon'
  | 'asymmetric'
  | 'fish'
  | 'triangle'
  | 'wave';

export type BotEyeStyle = 'oval' | 'round' | 'wide' | 'tilt';

export interface BotAvatarVariant {
  id: string;
  name: string;
  shape: BotShape;
  /** Color plano en formato hexadecimal. */
  color: string;
  eyeStyle?: BotEyeStyle;
  /** Inclinación de los ojos en grados (para miradas expresivas). */
  eyeTilt?: number;
  /** Rotación de la forma (los ojos permanecen rectos). */
  rotation?: number;
  /** true para combinaciones creadas desde el editor. */
  custom?: boolean;
}

export const BOT_SHAPES: readonly BotShape[] = [
  'circle',
  'blob',
  'cloud',
  'hex',
  'drop',
  'squircle',
  'bean',
  'flower',
  'gem',
  'pebble',
  'arch',
  'pill',
  'shield',
  'star',
  'egg',
  'pentagon',
  'asymmetric',
  'fish',
  'triangle',
  'wave',
];

export const BOT_SHAPE_LABELS: Record<BotShape, string> = {
  circle: 'Círculo',
  blob: 'Blob',
  cloud: 'Nube',
  hex: 'Hexágono',
  drop: 'Gota',
  squircle: 'Cuadrado suave',
  bean: 'Habichuela',
  flower: 'Flor',
  gem: 'Gema',
  pebble: 'Guijarro',
  arch: 'Arco',
  pill: 'Píldora',
  shield: 'Escudo',
  star: 'Estrella',
  egg: 'Huevo',
  pentagon: 'Pentágono',
  asymmetric: 'Blob asimétrico',
  fish: 'Pez',
  triangle: 'Triángulo',
  wave: 'Onda',
};

export const BOT_EYE_STYLES: readonly { id: BotEyeStyle; label: string }[] = [
  { id: 'oval', label: 'Píldora' },
  { id: 'round', label: 'Redondos' },
  { id: 'wide', label: 'Grandes' },
  { id: 'tilt', label: 'Inclinados' },
];

export const BOT_AVATAR_VARIANTS: readonly BotAvatarVariant[] = [
  // Colección inspirada en los monitos de referencia (16 formas/colores base)
  { id: 'carbon-circle', name: 'Carbón', shape: 'circle', color: '#2f3336', eyeTilt: -28 },
  { id: 'coral-asymmetric', name: 'Coral', shape: 'asymmetric', color: '#ff4d5a', eyeTilt: 8 },
  { id: 'azul-cloud', name: 'Azul nube', shape: 'cloud', color: '#2f7bf6' },
  { id: 'mandarina-flower', name: 'Mandarina', shape: 'flower', color: '#f59e0b', rotation: 8 },
  { id: 'naranja-hex', name: 'Naranja', shape: 'hex', color: '#f97316' },
  { id: 'topo-square', name: 'Topo', shape: 'squircle', color: '#9c7b66', rotation: -8 },
  { id: 'menta-pill', name: 'Menta', shape: 'pill', color: '#3ddc97' },
  { id: 'pizarra-drop', name: 'Pizarra', shape: 'drop', color: '#5b6b78' },
  { id: 'uva-star', name: 'Uva', shape: 'star', color: '#8b5cf6', eyeTilt: -8 },
  { id: 'azul-fish', name: 'Pez azul', shape: 'fish', color: '#0b8fe6' },
  { id: 'fuego-flower', name: 'Fuego', shape: 'flower', color: '#f97316', rotation: 18 },
  { id: 'fucsia-triangle', name: 'Fucsia', shape: 'triangle', color: '#e8458d', eyeTilt: 6 },
  { id: 'verde-hex', name: 'Verde', shape: 'hex', color: '#16c79a' },
  { id: 'mostaza-pentagon', name: 'Mostaza', shape: 'pentagon', color: '#f5b91f' },
  { id: 'turquesa-wave', name: 'Turquesa', shape: 'wave', color: '#22c7c7' },
  { id: 'grafito-pebble', name: 'Grafito', shape: 'pebble', color: '#2b3138', eyeTilt: 24 },
  { id: 'azul-blob', name: 'Azul', shape: 'blob', color: '#3b82f6' },
  { id: 'naranja-cloud', name: 'Naranja', shape: 'cloud', color: '#f97316' },
  { id: 'verde-drop', name: 'Verde', shape: 'drop', color: '#22c55e' },
  { id: 'rosa-flower', name: 'Rosa', shape: 'flower', color: '#ec4899' },
  { id: 'morado-hex', name: 'Morado', shape: 'hex', color: '#8b5cf6' },
  { id: 'rojo-squircle', name: 'Rojo', shape: 'squircle', color: '#ef4444' },
  { id: 'cafe-pebble', name: 'Café', shape: 'pebble', color: '#a9714b' },
  { id: 'teal-circle', name: 'Teal', shape: 'circle', color: '#14b8a6' },
  { id: 'amarillo-gem', name: 'Amarillo', shape: 'gem', color: '#eab308' },
  { id: 'indigo-bean', name: 'Índigo', shape: 'bean', color: '#6366f1' },
  { id: 'lima-cloud', name: 'Lima', shape: 'cloud', color: '#84cc16' },
  { id: 'coral-blob', name: 'Coral', shape: 'blob', color: '#fb7185' },
  { id: 'cielo-drop', name: 'Cielo', shape: 'drop', color: '#0ea5e9' },
  { id: 'uva-flower', name: 'Uva', shape: 'flower', color: '#a855f7' },
  { id: 'menta-squircle', name: 'Menta', shape: 'squircle', color: '#34d399' },
  { id: 'fucsia-pill', name: 'Fucsia', shape: 'pill', color: '#d946ef' },
  { id: 'oceano-arch', name: 'Océano', shape: 'arch', color: '#0284c7' },
  { id: 'durazno-egg', name: 'Durazno', shape: 'egg', color: '#fb923c' },
  { id: 'bosque-shield', name: 'Bosque', shape: 'shield', color: '#16a34a' },
  { id: 'violeta-star', name: 'Violeta', shape: 'star', color: '#7c3aed' },
  { id: 'cereza-blob', name: 'Cereza', shape: 'blob', color: '#f43f5e' },
  { id: 'cian-cloud', name: 'Cian', shape: 'cloud', color: '#06b6d4' },
  { id: 'esmeralda-hex', name: 'Esmeralda', shape: 'hex', color: '#10b981' },
  { id: 'magma-drop', name: 'Magma', shape: 'drop', color: '#ea580c' },
  { id: 'lavanda-flower', name: 'Lavanda', shape: 'flower', color: '#c084fc' },
];

/** Paleta rápida para el personalizador de mascotas. */
export const BOT_COLOR_PALETTE: readonly string[] = [
  '#3b82f6',
  '#06b6d4',
  '#14b8a6',
  '#22c55e',
  '#84cc16',
  '#eab308',
  '#fb923c',
  '#ea580c',
  '#f97316',
  '#ef4444',
  '#f43f5e',
  '#ec4899',
  '#d946ef',
  '#a855f7',
  '#7c3aed',
  '#6366f1',
  '#a9714b',
  '#64748b',
];

export const DEFAULT_BOT_AVATAR_ID = BOT_AVATAR_VARIANTS[0].id;

/** Nombres aceptados por la prop `color` además de cualquier hex válido. */
export const BOT_COLOR_NAMES: Record<string, string> = {
  azul: '#3b82f6',
  blue: '#3b82f6',
  naranja: '#f97316',
  orange: '#f97316',
  verde: '#22c55e',
  green: '#22c55e',
  rosa: '#ec4899',
  pink: '#ec4899',
  morado: '#8b5cf6',
  purple: '#8b5cf6',
  rojo: '#ef4444',
  red: '#ef4444',
  cafe: '#a9714b',
  café: '#a9714b',
  coffee: '#a9714b',
  teal: '#14b8a6',
  amarillo: '#eab308',
  yellow: '#eab308',
  indigo: '#6366f1',
  índigo: '#6366f1',
  lima: '#84cc16',
  lime: '#84cc16',
  coral: '#fb7185',
  cielo: '#0ea5e9',
  sky: '#0ea5e9',
  uva: '#a855f7',
  grape: '#a855f7',
  menta: '#34d399',
  mint: '#34d399',
  amber: '#e3a36a',
};

const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

export function resolveBotColor(input?: string): string {
  const value = (input ?? '').trim().toLowerCase();
  if (!value) return '#e3a36a';
  if (HEX_COLOR.test(value)) return value;
  const withoutHash = value.startsWith('#') ? value : `#${value}`;
  if (HEX_COLOR.test(withoutHash)) return withoutHash;
  return BOT_COLOR_NAMES[value] ?? '#e3a36a';
}

const VARIANT_MAP = new Map(BOT_AVATAR_VARIANTS.map((variant) => [variant.id, variant]));

const CUSTOM_AVATAR_PATTERN = new RegExp(
  `^custom:(${BOT_SHAPES.join('|')}):([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})(?::(oval|round|wide|tilt))?$`,
  'i',
);

/** Codifica una combinación personalizada como id persistible en el agente. */
export function encodeCustomBotAvatar(
  shape: BotShape,
  color: string,
  eyeStyle: BotEyeStyle = 'oval',
): string {
  const hex = resolveBotColor(color).replace('#', '').toLowerCase();
  return `custom:${shape}:${hex}:${eyeStyle}`;
}

export function parseCustomBotAvatar(id?: string | null): BotAvatarVariant | null {
  if (!id) return null;
  const match = CUSTOM_AVATAR_PATTERN.exec(id.trim());
  if (!match) return null;
  const shape = match[1].toLowerCase() as BotShape;
  const color = `#${match[2].toLowerCase()}`;
  const eyeStyle = (match[3]?.toLowerCase() as BotEyeStyle | undefined) ?? 'oval';
  return {
    id: `custom:${shape}:${match[2].toLowerCase()}:${eyeStyle}`,
    name: 'Personalizada',
    shape,
    color,
    eyeStyle,
    custom: true,
  };
}

export function getBotAvatarVariant(id?: string | null): BotAvatarVariant {
  if (id) {
    const found = VARIANT_MAP.get(id) ?? parseCustomBotAvatar(id);
    if (found) return found;
  }
  return BOT_AVATAR_VARIANTS[0];
}

export function isBotAvatarVariantId(id: unknown): id is string {
  return typeof id === 'string' && (VARIANT_MAP.has(id) || parseCustomBotAvatar(id) !== null);
}

export function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Selección estable a partir de un identificador (útil para rehidratar agentes). */
export function pickBotAvatarForSeed(seed: string): BotAvatarVariant {
  const index = hashString(seed) % BOT_AVATAR_VARIANTS.length;
  return BOT_AVATAR_VARIANTS[index];
}

/** Variante aleatoria fresca; si se pasa `seed`, es determinista. */
export function pickRandomBotAvatar(seed?: string): BotAvatarVariant {
  if (seed !== undefined) return pickBotAvatarForSeed(seed);
  const index = Math.floor(Math.random() * BOT_AVATAR_VARIANTS.length);
  return BOT_AVATAR_VARIANTS[index];
}

/** Primera variante que no esté en uso; si están todas, rota por índice. */
export function pickUnusedBotAvatar(variantIds: Array<string | undefined>, fallbackSeed = ''): BotAvatarVariant {
  const used = new Set(variantIds.filter(Boolean));
  const free = BOT_AVATAR_VARIANTS.find((variant) => !used.has(variant.id));
  if (free) return free;
  return pickBotAvatarForSeed(`${fallbackSeed}:${used.size}`);
}
