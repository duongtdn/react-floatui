import { SELECTORS, TRANSITIONS } from './constants';

/**
 * DOM effects utilities - handles side effects like blur and scroll prevention
 */

/**
 * Manages blur background effect
 */
export class BlurBackgroundManager {
  private static activeBlurCount = 0;

  static apply(blurAmount: number): void {
    if (blurAmount <= 0) return;

    const rootElement = this.getRootElement();
    if (!rootElement) return;

    this.activeBlurCount++;
    rootElement.style.filter = `blur(${blurAmount}px)`;
    rootElement.style.transition = TRANSITIONS.FILTER;
  }

  static remove(): void {
    if (this.activeBlurCount <= 0) return;

    this.activeBlurCount--;

    if (this.activeBlurCount === 0) {
      const rootElement = this.getRootElement();
      if (rootElement) {
        rootElement.style.filter = '';
        rootElement.style.transition = '';
      }
    }
  }

  private static getRootElement(): HTMLElement | null {
    const rootElement = document.querySelector(SELECTORS.ROOT) || document.body.children[0];
    return rootElement && rootElement !== document.body ? rootElement as HTMLElement : null;
  }
}

/**
 * Manages body scroll prevention
 */
export class ScrollManager {
  private static scrollPosition = 0;
  private static activeScrollPreventCount = 0;

  static prevent(): void {
    if (this.activeScrollPreventCount === 0) {
      this.scrollPosition = window.scrollY;
      const body = document.body;

      body.style.position = 'fixed';
      body.style.top = `-${this.scrollPosition}px`;
      body.style.width = '100%';
      body.style.overflow = 'hidden';
    }

    this.activeScrollPreventCount++;
  }

  static restore(): void {
    if (this.activeScrollPreventCount <= 0) return;

    this.activeScrollPreventCount--;

    if (this.activeScrollPreventCount === 0) {
      const body = document.body;

      body.style.position = '';
      body.style.top = '';
      body.style.width = '';
      body.style.overflow = '';

      if (this.scrollPosition) {
        window.scrollTo(0, this.scrollPosition);
        this.scrollPosition = 0;
      }
    }
  }
}

