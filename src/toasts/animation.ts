import type { ToastAnimationConfig, ToastAnimationOptions, ToastAnimationState } from './types';

/**
 * Animation Engine - Pure animation logic with no side effects
 * Responsible for: state transitions, timing calculations, configuration normalization
 */

/**
 * Default animation configuration values
 */
export const ANIMATION_DEFAULTS = {
  duration: 300,
  direction: 'top' as const,
} as const;

/**
 * Animation state machine configuration
 */
export const ANIMATION_STATES = {
  ENTERING: 'entering' as const,
  VISIBLE: 'visible' as const,
  EXITING: 'exiting' as const,
} as const;

/**
 * Animation timing configuration
 */
export const ANIMATION_TIMING = {
  FRAME_DELAY: 16, // One frame delay for smooth initialization
  DEFAULT_DURATION: 300,
  TRANSITION_EASING: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

/**
 * Normalizes animation configuration to a consistent format
 * Pure function with no side effects
 */
export function normalizeAnimationConfig(
  animation?: ToastAnimationOptions | ToastAnimationConfig
): ToastAnimationOptions | undefined {
  if (!animation) {
    return undefined;
  }

  // Handle shorthand configuration (ToastAnimationConfig)
  if ('type' in animation && animation.type) {
    return {
      entry: {
        type: animation.type,
        direction: animation.direction ?? ANIMATION_DEFAULTS.direction,
        duration: animation.duration ?? ANIMATION_DEFAULTS.duration,
      },
      exit: {
        type: 'fade',
        direction: ANIMATION_DEFAULTS.direction,
        duration: ANIMATION_DEFAULTS.duration,
      },
    };
  }

  // Handle full configuration (ToastAnimationOptions)
  const animationOptions = animation as ToastAnimationOptions;
  const result: ToastAnimationOptions = {};

  if (animationOptions.entry) {
    result.entry = {
      type: animationOptions.entry.type!,
      direction: animationOptions.entry.direction ?? ANIMATION_DEFAULTS.direction,
      duration: animationOptions.entry.duration ?? ANIMATION_DEFAULTS.duration,
    };

    // Default exit animation if entry is specified
    result.exit = animationOptions.exit ? {
      type: animationOptions.exit.type!,
      direction: animationOptions.exit.direction ?? ANIMATION_DEFAULTS.direction,
      duration: animationOptions.exit.duration ?? ANIMATION_DEFAULTS.duration,
    } : {
      type: 'fade',
      direction: ANIMATION_DEFAULTS.direction,
      duration: ANIMATION_DEFAULTS.duration,
    };
  }

  return Object.keys(result).length > 0 ? result : undefined;
}

/**
 * Calculates animation timing for a given state transition
 */
export function calculateAnimationTiming(
  fromState: ToastAnimationState,
  toState: ToastAnimationState,
  config?: ToastAnimationOptions
): number {
  if (!config) {
    return 0;
  }

  switch (toState) {
    case ANIMATION_STATES.ENTERING:
      return ANIMATION_TIMING.FRAME_DELAY;
    case ANIMATION_STATES.VISIBLE:
      return config.entry?.duration ?? ANIMATION_TIMING.DEFAULT_DURATION;
    case ANIMATION_STATES.EXITING:
      return config.exit?.duration ?? ANIMATION_TIMING.DEFAULT_DURATION;
    default:
      return 0;
  }
}

/**
 * Determines the next animation state based on current state and triggers
 */
export function getNextAnimationState(
  currentState: ToastAnimationState,
  trigger: 'initialize' | 'show' | 'hide',
  hasAnimation: boolean
): ToastAnimationState | null {
  if (!hasAnimation) {
    return trigger === 'hide' ? ANIMATION_STATES.EXITING : ANIMATION_STATES.VISIBLE;
  }

  switch (currentState) {
    case ANIMATION_STATES.ENTERING:
      return trigger === 'show' ? ANIMATION_STATES.VISIBLE : null;
    case ANIMATION_STATES.VISIBLE:
      return trigger === 'hide' ? ANIMATION_STATES.EXITING : null;
    case ANIMATION_STATES.EXITING:
      return null; // Final state
    default:
      return trigger === 'initialize' ? ANIMATION_STATES.ENTERING : null;
  }
}

/**
 * Validates animation configuration
 */
export function validateAnimationConfig(config?: ToastAnimationOptions): boolean {
  if (!config) {
    return true; // No animation is valid
  }

  // Check entry animation
  if (config.entry) {
    if (!config.entry.type) {
      return false;
    }
    if (config.entry.duration !== undefined && config.entry.duration < 0) {
      return false;
    }
  }

  // Check exit animation
  if (config.exit) {
    if (!config.exit.type) {
      return false;
    }
    if (config.exit.duration !== undefined && config.exit.duration < 0) {
      return false;
    }
  }

  return true;
}

/**
 * Animation state machine class for managing toast animation lifecycle
 */
export class ToastAnimationStateMachine {
  private currentState: ToastAnimationState = ANIMATION_STATES.ENTERING;
  private config?: ToastAnimationOptions;
  private timers: Set<number> = new Set();

  constructor(config?: ToastAnimationOptions) {
    this.config = normalizeAnimationConfig(config);
  }

  /**
   * Get current animation state
   */
  getCurrentState(): ToastAnimationState {
    return this.currentState;
  }

  /**
   * Get animation configuration
   */
  getConfig(): ToastAnimationOptions | undefined {
    return this.config;
  }

  /**
   * Transition to next state with proper timing
   */
  transition(
    trigger: 'initialize' | 'show' | 'hide',
    callback: (state: ToastAnimationState) => void
  ): void {
    const nextState = getNextAnimationState(
      this.currentState,
      trigger,
      !!this.config
    );

    if (!nextState) {
      return; // No valid transition
    }

    const delay = calculateAnimationTiming(this.currentState, nextState, this.config);

    if (delay > 0) {
      const timer = setTimeout(() => {
        this.currentState = nextState;
        this.timers.delete(timer);
        callback(nextState);
      }, delay);

      this.timers.add(timer);
    } else {
      this.currentState = nextState;
      callback(nextState);
    }
  }

  /**
   * Cleanup all timers
   */
  cleanup(): void {
    this.timers.forEach(timer => clearTimeout(timer));
    this.timers.clear();
  }
}