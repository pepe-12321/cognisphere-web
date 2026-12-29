import {
  useMemo,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { cn } from '../lib/cn';
import {
  isBotAvatarVariantId,
  getBotAvatarVariant,
  hashString,
  pickRandomBotAvatar,
  resolveBotColor,
  type BotAvatarVariant,
  type BotEyeStyle,
  type BotShape,
} from './botAvatarVariants';

/**
 * Mascota de agente dibujada con SVG puro (dos ojos blancos + forma orgánica).
 * Al pasar el cursor, los ojos y la forma siguen ligeramente al puntero.
 *
 * @example
 * <BotAvatar variant={agent.avatar} size={34} />
 * <BotAvatar color="rosa" shape="cloud" size={48} />
 * <BotAvatar variant="random" size={44} />
 */
export interface BotAvatarProps {
  /** Hex (`#3b82f6`) o nombre (`azul`, `naranja`, `rosa`…). */
  color?: string;
  /** Forma orgánica; por defecto `blob`. */
  shape?: BotShape;
  /** Tamaño en píxeles. */
  size?: number;
  /** Variante predefinida (`'azul-blob'`), personalizada o `'random'`. */
  variant?: string | BotAvatarVariant | 'random';
  /** Forma de los ojos. */
  eyeStyle?: BotEyeStyle;
  /** Los ojos y la forma siguen al cursor mientras está encima. */
  lookAtCursor?: boolean;
  /** Animación sutil de mascota (respiración + parpadeo). */
  animated?: boolean;
  className?: string;
  title?: string;
}

interface EyeSpec {
  x: number;
  y: number;
  width: number;
  height: number;
  gap: number;
}

const DEFAULT_EYES: EyeSpec = { x: 32, y: 25.5, width: 6.1, height: 12.2, gap: 12.4 };

const EYE_STYLE_SPECS: Record<BotEyeStyle, Pick<EyeSpec, 'width' | 'height'>> = {
  oval: { width: 6.1, height: 12.2 },
  round: { width: 7.5, height: 7.5 },
  wide: { width: 8.2, height: 11.8 },
  tilt: { width: 6.1, height: 12.2 },
};

const EYE_OVERRIDES: Partial<Record<BotShape, Partial<EyeSpec>>> = {
  cloud: { y: 25.5 },
  drop: { y: 25.5 },
  flower: { y: 25.5, gap: 12.8 },
  gem: { y: 25.5 },
  bean: { y: 25.5 },
  pebble: { y: 25.5 },
  arch: { y: 25.5 },
  pill: { y: 25.5 },
  star: { y: 25.5, gap: 12 },
  egg: { y: 25.5 },
  hex: { y: 25.5 },
  squircle: { y: 25.5 },
  circle: { y: 25.5 },
  shield: { y: 25.5 },
  blob: { y: 25.5 },
  pentagon: { y: 25.5 },
  asymmetric: { x: 33.5, y: 25.5 },
  fish: { x: 42.5, y: 24, gap: 12.8 },
  triangle: { y: 26.5, gap: 12 },
  wave: { y: 25.5 },
};

function renderShape(shape: BotShape, color: string): ReactNode {
  switch (shape) {
    case 'circle':
      return <circle cx="32" cy="32" r="27" fill={color} />;
    case 'blob':
      return (
        <path
          d="M32 5.5c11 0 22.5 6.5 25.5 18.5 3 12-2 24.5-13.5 30.5S17 59 10 48.5C3 38 7 20 18 12c4.2-2.8 8.8-6.5 14-6.5Z"
          fill={color}
        />
      );
    case 'cloud':
      return (
        <path
          d="M17.5 52C9 52 4.5 45.5 5.5 38.5c.7-5.6 4.4-9.6 9.8-10.8C17 19.5 23.8 14.5 32 14.5c7.1 0 12.7 3.6 15.4 9.5 1.4-.9 3-1.4 4.8-1.4 6.4 0 11 4.8 11 11 0 1.2-.2 2.4-.6 3.4 4.1 1.6 6.4 4.6 6.4 8.6 0 5.5-4.4 9.4-10.5 9.4H17.5Z"
          fill={color}
        />
      );
    case 'hex':
      return (
        <path
          d="M32 6.5 53 18.6v26.8L32 57.5 11 45.4V18.6Z"
          fill={color}
          stroke={color}
          strokeWidth="7"
          strokeLinejoin="round"
        />
      );
    case 'drop':
      return (
        <path
          d="M32 5.5C39 15 51.5 28.5 51.5 41c0 11-8.7 18-19.5 18s-19.5-7-19.5-18C12.5 28.5 25 15 32 5.5Z"
          fill={color}
        />
      );
    case 'squircle':
      return <rect x="7" y="7" width="50" height="50" rx="17" fill={color} />;
    case 'bean':
      return (
        <path
          d="M22.5 9.5c9.5-4 20.5-.5 26.5 8 5.8 8.8 8.2 19.5 2.5 27.5-5.2 7.2-15 9-24 6-9-3-15.6-11-16.6-20.5-1-8.2 2.6-17 11.6-21Z"
          fill={color}
        />
      );
    case 'flower':
      return (
        <g fill={color}>
          <circle cx="32" cy="32" r="20" />
          <circle cx="32" cy="15.5" r="11" />
          <circle cx="46" cy="23.5" r="11" />
          <circle cx="46" cy="40.5" r="11" />
          <circle cx="32" cy="48.5" r="11" />
          <circle cx="18" cy="40.5" r="11" />
          <circle cx="18" cy="23.5" r="11" />
        </g>
      );
    case 'gem':
      return (
        <path
          d="M32 6.5 54.5 23 45.5 55.5H18.5L9.5 23Z"
          fill={color}
          stroke={color}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    case 'arch':
      return (
        <path
          d="M12 58V30C12 16.2 20.9 6 32 6s20 10.2 20 24v28c0 2.8-2.2 5-5 5H17c-2.8 0-5-2.2-5-5Z"
          fill={color}
        />
      );
    case 'pill':
      return <rect x="6" y="16" width="52" height="32" rx="16" fill={color} />;
    case 'shield':
      return (
        <path
          d="M32 6.5 53 13v18.8c0 12.2-8.4 21-21 25.7-12.6-4.7-21-13.5-21-25.7V13Z"
          fill={color}
          stroke={color}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      );
    case 'star':
      return (
        <polygon
          points="32,6.5 39.6,23.4 58,25.4 44.4,38.2 48.1,56.3 32,47 15.9,56.3 19.6,38.2 6,25.4 24.4,23.4"
          fill={color}
          stroke={color}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      );
    case 'egg':
      return (
        <path
          d="M32 5.5c10.5 0 20 15.5 20 31 0 13.2-8.4 22-20 22s-20-8.8-20-22c0-15.5 9.5-31 20-31Z"
          fill={color}
        />
      );
    case 'pentagon':
      return (
        <polygon
          points="32,6.5 55,23.5 47,55.5 17,55.5 9,23.5"
          fill={color}
          stroke={color}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    case 'asymmetric':
      return (
        <polygon
          points="22,7 54,24 49,54 12,48 8,25"
          fill={color}
          stroke={color}
          strokeWidth="7"
          strokeLinejoin="round"
        />
      );
    case 'fish':
      return (
        <g>
          <polygon
            points="24,32 40,10 55,19 55,45 40,54"
            fill={color}
            stroke={color}
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M10 18.5 24 32 10 45.5"
            fill="none"
            stroke={color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'triangle':
      return (
        <path
          d="M32 6.5c3.5 0 5.8 2.6 7.6 6.4l14.2 30.6c2.4 5.2-1 9.5-6.6 9.5H16.8C11.2 53 7.8 48.7 10.2 43.5L24.4 12.9C26.2 9.1 28.5 6.5 32 6.5Z"
          fill={color}
        />
      );
    case 'wave':
      return (
        <path
          d="M18.5 18.5c8.5 3.2 18.5 3.2 27 0 9-3.4 15 3 15 11.5v2.5C60.5 43.5 51.5 50 40 50H24C12.5 50 3.5 43.5 3.5 32.5V30c0-8.5 6-14.9 15-11.5Z"
          fill={color}
        />
      );
    case 'pebble':
    default:
      return (
        <path
          d="M11.5 25.5C13 15.5 22 8.5 34 8.5c12 0 20.5 7 21.5 17.5 1 10-4 18.5-10 23.5-7 5.8-18.5 6.8-26.5 1C11 45.5 8 36 11.5 25.5Z"
          fill={color}
        />
      );
  }
}

export function BotAvatar({
  color,
  shape = 'blob',
  size = 36,
  variant,
  eyeStyle = 'oval',
  lookAtCursor = true,
  animated = true,
  className,
  title,
}: BotAvatarProps) {
  const rootRef = useRef<HTMLSpanElement>(null);

  const resolvedVariant = useMemo<BotAvatarVariant | null>(() => {
    if (variant === 'random') return pickRandomBotAvatar();
    if (!variant) return null;
    if (typeof variant === 'string') {
      return isBotAvatarVariantId(variant) ? getBotAvatarVariant(variant) : null;
    }
    return variant;
  }, [variant]);

  const finalShape = resolvedVariant?.shape ?? shape;
  const finalColor = resolveBotColor(resolvedVariant?.color ?? color);
  const finalEyeStyle = resolvedVariant?.eyeStyle ?? eyeStyle;
  const variantId = resolvedVariant?.id ?? `${finalShape}:${finalColor}:${finalEyeStyle}`;

  const eyes: EyeSpec = {
    ...DEFAULT_EYES,
    ...EYE_STYLE_SPECS[finalEyeStyle],
    ...EYE_OVERRIDES[finalShape],
  };
  const leftX = eyes.x - eyes.gap / 2 - eyes.width / 2;
  const rightX = eyes.x + eyes.gap / 2 - eyes.width / 2;
  const eyeTilt = resolvedVariant?.eyeTilt ?? (finalEyeStyle === 'tilt' ? 20 : 0);
  const shapeRotation = resolvedVariant?.rotation ?? 0;
  const leftCenter = { x: leftX + eyes.width / 2, y: eyes.y + eyes.height / 2 };
  const rightCenter = { x: rightX + eyes.width / 2, y: eyes.y + eyes.height / 2 };

  const hash = hashString(variantId);
  const style = {
    width: size,
    height: size,
    '--bot-bob-delay': `${-((hash % 3400) / 1000)}s`,
    '--bot-blink-delay': `${(hash % 4600) / 1000}s`,
  } as CSSProperties;

  const updateGaze = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const element = rootRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.max(
      -1,
      Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.85)),
    );
    const ny = Math.max(
      -1,
      Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.85)),
    );
    element.style.setProperty('--bot-look-x', nx.toFixed(3));
    element.style.setProperty('--bot-look-y', ny.toFixed(3));
    element.dataset.looking = 'true';
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (!lookAtCursor || event.pointerType === 'touch') return;
    updateGaze(event);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (!lookAtCursor || event.pointerType === 'touch') return;
    updateGaze(event);
  };

  const handlePointerLeave = () => {
    const element = rootRef.current;
    if (!element) return;
    element.dataset.looking = 'false';
    element.style.setProperty('--bot-look-x', '0');
    element.style.setProperty('--bot-look-y', '0');
  };

  const label = title;
  return (
    <span
      ref={rootRef}
      className={cn('bot-avatar inline-flex shrink-0 items-center justify-center', className)}
      style={style}
      data-shape={finalShape}
      data-animated={animated ? 'true' : 'false'}
      data-looking="false"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        className="h-full w-full overflow-visible"
        focusable="false"
      >
        <g className="bot-avatar__tilt">
          <g className="bot-avatar__motion">
            <g className="bot-avatar__shape">
              <g
                transform={
                  shapeRotation ? `rotate(${shapeRotation} 32 32)` : undefined
                }
              >
                {renderShape(finalShape, finalColor)}
              </g>
            </g>
            <g className="bot-avatar__gaze">
              <g className="bot-avatar__eyes" fill="#ffffff">
                <rect
                  x={leftX}
                  y={eyes.y}
                  width={eyes.width}
                  height={eyes.height}
                  rx={eyes.width / 2}
                  transform={
                    eyeTilt
                      ? `rotate(${eyeTilt} ${leftCenter.x} ${leftCenter.y})`
                      : undefined
                  }
                />
                <rect
                  x={rightX}
                  y={eyes.y}
                  width={eyes.width}
                  height={eyes.height}
                  rx={eyes.width / 2}
                  transform={
                    eyeTilt
                      ? `rotate(${eyeTilt} ${rightCenter.x} ${rightCenter.y})`
                      : undefined
                  }
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </span>
  );
}
