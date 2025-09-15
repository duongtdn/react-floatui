import { ModalOptions, ModalOverlayConfig, AnimationConfig } from './types';

/**
 * Generates a unique identifier for modal instances
 * Uses crypto.randomUUID when available, falls back to timestamp + random string
 */
export function generateModalId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `modal-${crypto.randomUUID()}`;
  }

  // Fallback for environments without crypto.randomUUID
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 15);
  return `modal-${timestamp}-${randomStr}`;
}

/**
 * Default z-index for modal containers
 */
export const MODAL_BASE_Z_INDEX = 1000;

/**
 * Default overlay opacity
 */
export const DEFAULT_OVERLAY_OPACITY = 0.5;

/**
 * Default overlay color
 */
export const DEFAULT_OVERLAY_COLOR = '0, 0, 0';

/**
 * Default animation duration in milliseconds
 */
export const DEFAULT_ANIMATION_DURATION = 200;

/**
 * Default animation configuration
 */
export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  type: 'fade',
  duration: DEFAULT_ANIMATION_DURATION,
} as const;

/**
 * Default modal options
 */
export const DEFAULT_MODAL_OPTIONS: Required<ModalOptions> = {
  blurBackground: 0,
  overlay: true,
  preventScroll: true,
  closeOnClickOutside: false,
  closeOnEsc: false,
  animation: DEFAULT_ANIMATION_CONFIG,
} as const;

/**
 * Modal container styles
 */
export const MODAL_CONTAINER_STYLES: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: MODAL_BASE_Z_INDEX,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
} as const;

/**
 * Merges user options with defaults
 */
export function mergeModalOptions(options?: ModalOptions): Required<ModalOptions> {
  return {
    ...DEFAULT_MODAL_OPTIONS,
    ...options,
  };
}

/**
 * Creates overlay styles based on options and stack index
 */
export function createModalOverlayStyles(
  stackIndex: number,
  options: Required<ModalOptions>
): React.CSSProperties {
  const { overlay } = options;

  if (overlay === false) {
    return {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: MODAL_BASE_Z_INDEX + stackIndex,
      pointerEvents: 'none',
    } as const;
  }

  const overlayConfig: ModalOverlayConfig = overlay === true
    ? { color: DEFAULT_OVERLAY_COLOR, opacity: DEFAULT_OVERLAY_OPACITY }
    : { color: DEFAULT_OVERLAY_COLOR, opacity: DEFAULT_OVERLAY_OPACITY, ...overlay };

  const backgroundColor = overlayConfig.color?.includes(',')
    ? `rgba(${overlayConfig.color}, ${overlayConfig.opacity})`
    : `${overlayConfig.color}${Math.round((overlayConfig.opacity || DEFAULT_OVERLAY_OPACITY) * 255).toString(16).padStart(2, '0')}`;

  return {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: MODAL_BASE_Z_INDEX + stackIndex,
  } as const;
}

/**
 * Applies blur background effect
 */
export function applyBlurBackground(blurAmount: number): void {
  if (blurAmount <= 0) return;

  const rootElement = document.querySelector('#root') || document.body.children[0];
  if (rootElement && rootElement !== document.body) {
    (rootElement as HTMLElement).style.filter = `blur(${blurAmount}px)`;
    (rootElement as HTMLElement).style.transition = 'filter 0.2s ease-out';
  }
}

/**
 * Removes blur background effect
 */
export function removeBlurBackground(): void {
  const rootElement = document.querySelector('#root') || document.body.children[0];
  if (rootElement && rootElement !== document.body) {
    (rootElement as HTMLElement).style.filter = '';
    (rootElement as HTMLElement).style.transition = '';
  }
}

/**
 * Prevents body scroll
 */
export function preventBodyScroll(): void {
  const body = document.body;
  const scrollY = window.scrollY;

  body.style.position = 'fixed';
  body.style.top = `-${scrollY}px`;
  body.style.width = '100%';
  body.style.overflow = 'hidden';
}

/**
 * Restores body scroll
 */
export function restoreBodyScroll(): void {
  const body = document.body;
  const scrollY = parseInt(body.style.top || '0') * -1;

  body.style.position = '';
  body.style.top = '';
  body.style.width = '';
  body.style.overflow = '';

  if (scrollY) {
    window.scrollTo(0, scrollY);
  }
}

/**
 * Merges animation configuration with defaults
 */
export function mergeAnimationConfig(config?: AnimationConfig): AnimationConfig {
  if (!config) {
    return DEFAULT_ANIMATION_CONFIG;
  }

  const defaults = {
    duration: DEFAULT_ANIMATION_DURATION,
    ...(config.type === 'float' ? { direction: 'up' as const } : {}),
  };

  return { ...defaults, ...config };
}

/**
 * Generates keyframes for fade animation
 */
function createFadeKeyframes(): string {
  return `
    @keyframes modalFadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    @keyframes modalFadeOut {
      from {
        opacity: 1;
      }
      to {
        opacity: 0;
      }
    }
  `;
}

/**
 * Generates keyframes for float animation
 */
function createFloatKeyframes(direction: 'up' | 'down'): string {
  // When direction is 'up', element starts from below (positive translateY) and moves up
  // When direction is 'down', element starts from above (negative translateY) and moves down
  const translateValue = direction === 'up' ? '20px' : '-20px';
  const animationSuffix = direction === 'up' ? 'Up' : 'Down';
  
  return `
    @keyframes modalFloat${animationSuffix}In {
      from {
        opacity: 0;
        transform: translateY(${translateValue});
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes modalFloat${animationSuffix}Out {
      from {
        opacity: 1;
        transform: translateY(0);
      }
      to {
        opacity: 0;
        transform: translateY(${translateValue});
      }
    }
  `;
}/**
 * Generates keyframes for scale animation
 */
function createScaleKeyframes(): string {
  return `
    @keyframes modalScaleIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
    @keyframes modalScaleOut {
      from {
        opacity: 1;
        transform: scale(1);
      }
      to {
        opacity: 0;
        transform: scale(0.9);
      }
    }
  `;
}

/**
 * Injects animation keyframes into the document head
 */
export function ensureAnimationKeyframes(config: AnimationConfig): void {
  // Include direction in styleId for float animations to avoid conflicts
  const styleId = config.type === 'float' 
    ? `modal-animation-${config.type}-${config.direction || 'up'}`
    : `modal-animation-${config.type}`;
  
  // Check if keyframes already exist
  if (document.getElementById(styleId)) {
    return;
  }

  let keyframes: string;
  
  switch (config.type) {
    case 'fade':
      keyframes = createFadeKeyframes();
      break;
    case 'float':
      keyframes = createFloatKeyframes(config.direction || 'up');
      break;
    case 'scale':
      keyframes = createScaleKeyframes();
      break;
    default:
      console.warn(`Unknown animation type: ${(config as any).type}`);
      return;
  }  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = keyframes;
  document.head.appendChild(style);
}

/**
 * Creates animation styles for modal content
 */
export function createAnimationStyles(
  config: AnimationConfig,
  animationState: 'entering' | 'visible' | 'exiting'
): React.CSSProperties {
  if (animationState === 'visible') {
    return {}; // No animation when fully visible
  }

  const mergedConfig = mergeAnimationConfig(config);
  const isEntering = animationState === 'entering';
  
  let animationName: string;
  
  if (config.type === 'float') {
    const direction = config.direction || 'up';
    const directionSuffix = direction === 'up' ? 'Up' : 'Down';
    const inOutSuffix = isEntering ? 'In' : 'Out';
    animationName = `modalFloat${directionSuffix}${inOutSuffix}`;
  } else {
    const typeName = config.type.charAt(0).toUpperCase() + config.type.slice(1);
    const inOutSuffix = isEntering ? 'In' : 'Out';
    animationName = `modal${typeName}${inOutSuffix}`;
  }

  return {
    animation: `${animationName} ${mergedConfig.duration}ms ease-out both`,
  };
}