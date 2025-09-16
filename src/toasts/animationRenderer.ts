import type {
  ToastAnimationConfig,
  ToastAnimationDirection,
  ToastAnimationType,
  ToastAnimationState
} from './types';
import { ANIMATION_TIMING } from './animation';

/**
 * Animation Renderer - Pure CSS style calculations
 * Responsible for: CSS transform/opacity calculations, transition timing
 * No side effects, only pure functions
 */

/**
 * CSS animation style result
 */
export interface AnimationStyles {
  opacity?: number;
  transform?: string;
  transition?: string;
}

/**
 * Transform generators for different animation types
 */
const TransformGenerators = {
  flyin: (direction: ToastAnimationDirection): string => {
    switch (direction) {
      case 'top':
        return 'translateY(-100%)';
      case 'bottom':
        return 'translateY(100%)';
      case 'left':
        return 'translateX(-100%)';
      case 'right':
        return 'translateX(100%)';
      default:
        return 'translateY(-100%)';
    }
  },

  fade: (): string => 'translateY(0)',

  scale: (): string => 'scale(0)',
} as const;

/**
 * Opacity generators for different animation types
 */
const OpacityGenerators = {
  flyin: () => 1,
  fade: () => 0,
  scale: () => 1,
} as const;

/**
 * Gets the initial transform for entry animations
 */
export function getEntryTransform(
  animationType: ToastAnimationType,
  direction: ToastAnimationDirection = 'top'
): string {
  const generator = TransformGenerators[animationType];
  return generator ? generator(direction) : 'translateY(0)';
}

/**
 * Gets the initial opacity for entry animations
 */
export function getEntryOpacity(animationType: ToastAnimationType): number {
  const generator = OpacityGenerators[animationType];
  return generator ? generator() : 1;
}

/**
 * Gets the final transform for exit animations
 */
export function getExitTransform(
  animationType: ToastAnimationType,
  direction: ToastAnimationDirection = 'top'
): string {
  // Exit transforms are the same as entry transforms
  return getEntryTransform(animationType, direction);
}

/**
 * Gets the final opacity for exit animations
 */
export function getExitOpacity(animationType: ToastAnimationType): number {
  // Most exit animations fade out
  return animationType === 'scale' ? 1 : 0;
}

/**
 * Creates a CSS transition string
 */
export function createTransition(
  duration: number,
  properties: string[] = ['all'],
  easing: string = ANIMATION_TIMING.TRANSITION_EASING
): string {
  return properties
    .map(prop => `${prop} ${duration}ms ${easing}`)
    .join(', ');
}

/**
 * Generates animation styles for a given state and configuration
 */
export function generateAnimationStyles(
  state: ToastAnimationState,
  entryConfig?: ToastAnimationConfig,
  exitConfig?: ToastAnimationConfig,
  isInitialized: boolean = false
): AnimationStyles {
  const styles: AnimationStyles = {};

  switch (state) {
    case 'entering':
      if (entryConfig?.type && !isInitialized) {
        // Initial state before animation
        styles.opacity = getEntryOpacity(entryConfig.type);
        styles.transform = getEntryTransform(entryConfig.type, entryConfig.direction);
        styles.transition = 'none'; // No transition for initial state
      } else if (entryConfig?.type && isInitialized) {
        // Animate to visible state
        styles.opacity = 1;
        styles.transform = 'translateY(0) scale(1)';
        styles.transition = createTransition(entryConfig.duration || 300, [
          'opacity',
          'transform'
        ]);
      } else {
        // No animation config but initialized
        styles.opacity = 1;
        styles.transform = 'translateY(0) scale(1)';
      }
      break;

    case 'visible':
      // Final visible state
      styles.opacity = 1;
      styles.transform = 'translateY(0) scale(1)';
      if (entryConfig?.duration) {
        styles.transition = createTransition(entryConfig.duration, [
          'opacity',
          'transform'
        ]);
      }
      break;

    case 'exiting':
      if (exitConfig?.type) {
        // Animate to exit state
        styles.opacity = getExitOpacity(exitConfig.type);
        styles.transform = getExitTransform(exitConfig.type, exitConfig.direction);
        styles.transition = createTransition(exitConfig.duration || 300, [
          'opacity',
          'transform'
        ]);
      }
      break;

    default:
      // Default visible state
      styles.opacity = 1;
      styles.transform = 'translateY(0) scale(1)';
      break;
  }

  return styles;
}

/**
 * Merges animation styles with base styles
 */
export function mergeWithBaseStyles(
  baseStyles: React.CSSProperties,
  animationStyles: AnimationStyles
): React.CSSProperties {
  return {
    ...baseStyles,
    ...animationStyles,
  };
}

/**
 * Animation renderer class for managing style generation
 */
export class ToastAnimationRenderer {
  private entryConfig?: ToastAnimationConfig;
  private exitConfig?: ToastAnimationConfig;

  constructor(entryConfig?: ToastAnimationConfig, exitConfig?: ToastAnimationConfig) {
    this.entryConfig = entryConfig;
    this.exitConfig = exitConfig;
  }

  /**
   * Generate styles for current animation state
   */
  getStyles(state: ToastAnimationState, isInitialized: boolean = false): AnimationStyles {
    return generateAnimationStyles(state, this.entryConfig, this.exitConfig, isInitialized);
  }

  /**
   * Update animation configuration
   */
  updateConfig(entryConfig?: ToastAnimationConfig, exitConfig?: ToastAnimationConfig): void {
    this.entryConfig = entryConfig;
    this.exitConfig = exitConfig;
  }

  /**
   * Check if animations are enabled
   */
  hasAnimations(): boolean {
    return !!(this.entryConfig || this.exitConfig);
  }
}