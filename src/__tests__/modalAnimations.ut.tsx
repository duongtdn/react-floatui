import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { UIKitProvider } from '../Provider';
import { useModal } from '../useModal';
import { useModalInstance } from '../useModalInstance';
import { 
  mergeAnimationConfig, 
  ensureAnimationKeyframes, 
  createAnimationStyles,
  DEFAULT_ANIMATION_CONFIG,
  DEFAULT_ANIMATION_DURATION
} from '../modals/modalUtils';
import type { AnimationConfig } from '../modals/types';

// Mock modal component for animation testing
function AnimationTestModal({ id }: { id?: string }) {
  const modal = useModalInstance();

  return (
    <div data-testid={`animation-modal${id ? `-${id}` : ''}`}>
      <p>Test animation modal</p>
      <button onClick={() => modal.resolve('closed')}>Close</button>
    </div>
  );
}

// Test wrapper for animation testing
function AnimationTestWrapper() {
  const modal = useModal([{ name: 'anim', comp: AnimationTestModal }]);
  const [isOpen, setIsOpen] = React.useState(false);

  const openWithAnimation = async (animation: AnimationConfig) => {
    setIsOpen(true);
    try {
      await modal.open('anim', {}, { animation });
    } catch (error) {
      // Handle modal rejection
    } finally {
      setIsOpen(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => openWithAnimation({ type: 'fade', duration: 200 })}
        data-testid="open-fade"
      >
        Open Fade
      </button>
      <button
        onClick={() => openWithAnimation({ type: 'float', direction: 'up', duration: 300 })}
        data-testid="open-float-up"
      >
        Open Float Up
      </button>
      <button
        onClick={() => openWithAnimation({ type: 'float', direction: 'down', duration: 300 })}
        data-testid="open-float-down"
      >
        Open Float Down
      </button>
      <button
        onClick={() => openWithAnimation({ type: 'scale', duration: 250 })}
        data-testid="open-scale"
      >
        Open Scale
      </button>
      <div data-testid="status">{isOpen ? 'open' : 'closed'}</div>
    </div>
  );
}

describe('Modal Animations', () => {
  beforeEach(() => {
    // Clean up any existing style elements
    const existingStyles = document.querySelectorAll('style[id^="modal-animation-"]');
    existingStyles.forEach(style => style.remove());
  });

  afterEach(() => {
    // Clean up any created style elements
    const existingStyles = document.querySelectorAll('style[id^="modal-animation-"]');
    existingStyles.forEach(style => style.remove());
  });

  describe('Animation Configuration Merging', () => {
    it('uses default config when no config provided', () => {
      const merged = mergeAnimationConfig();
      expect(merged).toEqual(DEFAULT_ANIMATION_CONFIG);
    });

    it('merges fade animation config with defaults', () => {
      const config: AnimationConfig = { type: 'fade', duration: 500 };
      const merged = mergeAnimationConfig(config);
      
      expect(merged).toEqual({
        type: 'fade',
        duration: 500
      });
    });

    it('merges float animation config with defaults', () => {
      const config: AnimationConfig = { type: 'float' };
      const merged = mergeAnimationConfig(config);
      
      expect(merged).toEqual({
        type: 'float',
        duration: DEFAULT_ANIMATION_DURATION,
        direction: 'up'
      });
    });

    it('respects custom float direction', () => {
      const config: AnimationConfig = { type: 'float', direction: 'down', duration: 400 };
      const merged = mergeAnimationConfig(config);
      
      expect(merged).toEqual({
        type: 'float',
        direction: 'down',
        duration: 400
      });
    });

    it('merges scale animation config with defaults', () => {
      const config: AnimationConfig = { type: 'scale' };
      const merged = mergeAnimationConfig(config);
      
      expect(merged).toEqual({
        type: 'scale',
        duration: DEFAULT_ANIMATION_DURATION
      });
    });
  });

  describe('Animation Keyframes Generation', () => {
    it('creates fade keyframes in document head', () => {
      const config: AnimationConfig = { type: 'fade', duration: 200 };
      ensureAnimationKeyframes(config);
      
      const styleElement = document.getElementById('modal-animation-fade');
      expect(styleElement).toBeInTheDocument();
      expect(styleElement?.textContent).toContain('@keyframes modalFadeIn');
      expect(styleElement?.textContent).toContain('@keyframes modalFadeOut');
    });

    it('creates float up keyframes in document head', () => {
      const config: AnimationConfig = { type: 'float', direction: 'up', duration: 300 };
      ensureAnimationKeyframes(config);
      
      const styleElement = document.getElementById('modal-animation-float-up');
      expect(styleElement).toBeInTheDocument();
      expect(styleElement?.textContent).toContain('@keyframes modalFloatUpIn');
      expect(styleElement?.textContent).toContain('@keyframes modalFloatUpOut');
      expect(styleElement?.textContent).toContain('translateY(20px)'); // Up direction moves from below
    });

    it('creates float down keyframes in document head', () => {
      const config: AnimationConfig = { type: 'float', direction: 'down', duration: 300 };
      ensureAnimationKeyframes(config);
      
      const styleElement = document.getElementById('modal-animation-float-down');
      expect(styleElement).toBeInTheDocument();
      expect(styleElement?.textContent).toContain('@keyframes modalFloatDownIn');
      expect(styleElement?.textContent).toContain('@keyframes modalFloatDownOut');
      expect(styleElement?.textContent).toContain('translateY(-20px)'); // Down direction moves from above
    });

    it('creates scale keyframes in document head', () => {
      const config: AnimationConfig = { type: 'scale', duration: 250 };
      ensureAnimationKeyframes(config);
      
      const styleElement = document.getElementById('modal-animation-scale');
      expect(styleElement).toBeInTheDocument();
      expect(styleElement?.textContent).toContain('@keyframes modalScaleIn');
      expect(styleElement?.textContent).toContain('@keyframes modalScaleOut');
      expect(styleElement?.textContent).toContain('scale(0.9)');
      expect(styleElement?.textContent).toContain('scale(1)');
    });

    it('does not duplicate keyframes for same animation type', () => {
      const config: AnimationConfig = { type: 'fade', duration: 200 };
      
      ensureAnimationKeyframes(config);
      ensureAnimationKeyframes(config);
      
      const styleElements = document.querySelectorAll('#modal-animation-fade');
      expect(styleElements).toHaveLength(1);
    });

    it('creates separate keyframes for different float directions', () => {
      const upConfig: AnimationConfig = { type: 'float', direction: 'up', duration: 300 };
      const downConfig: AnimationConfig = { type: 'float', direction: 'down', duration: 300 };
      
      ensureAnimationKeyframes(upConfig);
      ensureAnimationKeyframes(downConfig);
      
      const upStyle = document.getElementById('modal-animation-float-up');
      const downStyle = document.getElementById('modal-animation-float-down');
      
      expect(upStyle).toBeInTheDocument();
      expect(downStyle).toBeInTheDocument();
      expect(upStyle?.textContent).toContain('modalFloatUpIn');
      expect(downStyle?.textContent).toContain('modalFloatDownIn');
    });
  });

  describe('Animation Styles Creation', () => {
    it('creates entering animation styles', () => {
      const config: AnimationConfig = { type: 'fade', duration: 300 };
      const styles = createAnimationStyles(config, 'entering');
      
      expect(styles).toEqual({
        animation: 'modalFadeIn 300ms ease-out both'
      });
    });

    it('creates exiting animation styles', () => {
      const config: AnimationConfig = { type: 'scale', duration: 250 };
      const styles = createAnimationStyles(config, 'exiting');
      
      expect(styles).toEqual({
        animation: 'modalScaleOut 250ms ease-out both'
      });
    });

    it('creates float up animation styles', () => {
      const config: AnimationConfig = { type: 'float', direction: 'up', duration: 400 };
      const enteringStyles = createAnimationStyles(config, 'entering');
      const exitingStyles = createAnimationStyles(config, 'exiting');
      
      expect(enteringStyles).toEqual({
        animation: 'modalFloatUpIn 400ms ease-out both'
      });
      
      expect(exitingStyles).toEqual({
        animation: 'modalFloatUpOut 400ms ease-out both'
      });
    });

    it('creates float down animation styles', () => {
      const config: AnimationConfig = { type: 'float', direction: 'down', duration: 350 };
      const enteringStyles = createAnimationStyles(config, 'entering');
      const exitingStyles = createAnimationStyles(config, 'exiting');
      
      expect(enteringStyles).toEqual({
        animation: 'modalFloatDownIn 350ms ease-out both'
      });
      
      expect(exitingStyles).toEqual({
        animation: 'modalFloatDownOut 350ms ease-out both'
      });
    });

    it('returns empty styles for visible state', () => {
      const config: AnimationConfig = { type: 'fade', duration: 300 };
      const styles = createAnimationStyles(config, 'visible');
      
      expect(styles).toEqual({});
    });
  });

  describe('Modal Animation Integration', () => {
    it('opens modal with fade animation and injects keyframes', async () => {
      render(
        <UIKitProvider>
          <AnimationTestWrapper />
        </UIKitProvider>
      );

      fireEvent.click(screen.getByTestId('open-fade'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal')).toBeInTheDocument();
      });

      // Check that keyframes were injected
      const styleElement = document.getElementById('modal-animation-fade');
      expect(styleElement).toBeInTheDocument();
      
      // Check that animation styles are applied to the modal content wrapper
      const modalContent = screen.getByTestId('animation-modal').parentElement;
      const inlineStyle = modalContent?.getAttribute('style') || '';
      expect(inlineStyle).toContain('animation');
      expect(inlineStyle).toContain('modalFadeIn');
    });

    it('opens modal with float up animation', async () => {
      render(
        <UIKitProvider>
          <AnimationTestWrapper />
        </UIKitProvider>
      );

      fireEvent.click(screen.getByTestId('open-float-up'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal')).toBeInTheDocument();
      });

      // Check that float up keyframes were injected
      const styleElement = document.getElementById('modal-animation-float-up');
      expect(styleElement).toBeInTheDocument();
      expect(styleElement?.textContent).toContain('modalFloatUpIn');
    });

    it('opens modal with float down animation', async () => {
      render(
        <UIKitProvider>
          <AnimationTestWrapper />
        </UIKitProvider>
      );

      fireEvent.click(screen.getByTestId('open-float-down'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal')).toBeInTheDocument();
      });

      // Check that float down keyframes were injected
      const styleElement = document.getElementById('modal-animation-float-down');
      expect(styleElement).toBeInTheDocument();
      expect(styleElement?.textContent).toContain('modalFloatDownIn');
    });

    it('opens modal with scale animation', async () => {
      render(
        <UIKitProvider>
          <AnimationTestWrapper />
        </UIKitProvider>
      );

      fireEvent.click(screen.getByTestId('open-scale'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal')).toBeInTheDocument();
      });

      // Check that scale keyframes were injected
      const styleElement = document.getElementById('modal-animation-scale');
      expect(styleElement).toBeInTheDocument();
      expect(styleElement?.textContent).toContain('modalScaleIn');
    });

    it('handles modal close with exit animation timing', async () => {
      render(
        <UIKitProvider>
          <AnimationTestWrapper />
        </UIKitProvider>
      );

      fireEvent.click(screen.getByTestId('open-fade'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal')).toBeInTheDocument();
      });

      // Close the modal via button (immediate close)
      fireEvent.click(screen.getByText('Close'));

      await waitFor(() => {
        expect(screen.queryByTestId('animation-modal')).not.toBeInTheDocument();
      });
    });

    it('uses default animation when none specified', async () => {
      const DefaultAnimationWrapper = () => {
        const modal = useModal([{ name: 'default', comp: AnimationTestModal }]);

        return (
          <button
            onClick={() => modal.open('default', {})}
            data-testid="open-default"
          >
            Open Default
          </button>
        );
      };

      render(
        <UIKitProvider>
          <DefaultAnimationWrapper />
        </UIKitProvider>
      );

      fireEvent.click(screen.getByTestId('open-default'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal')).toBeInTheDocument();
      });

      // Should use default fade animation
      const styleElement = document.getElementById('modal-animation-fade');
      expect(styleElement).toBeInTheDocument();
    });
  });

  describe('Animation Type Validation', () => {
    it('handles unknown animation type gracefully', () => {
      // This test ensures the function doesn't crash with unknown types
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      
      const unknownConfig = { type: 'unknown', duration: 300 } as any;
      
      // Should not throw an error
      expect(() => ensureAnimationKeyframes(unknownConfig)).not.toThrow();
      
      // Should log a warning
      expect(consoleSpy).toHaveBeenCalledWith('Unknown animation type: unknown');
      
      consoleSpy.mockRestore();
    });

    it('handles missing duration in animation config', () => {
      const config: AnimationConfig = { type: 'fade' } as any;
      const merged = mergeAnimationConfig(config);
      
      expect(merged.duration).toBe(DEFAULT_ANIMATION_DURATION);
    });
  });

  describe('Multiple Modals with Different Animations', () => {
    it('handles multiple modals with different animation types', async () => {
      const MultiAnimationWrapper = () => {
        const modal = useModal([
          { name: 'fade', comp: (props: any) => <AnimationTestModal id="fade" {...props} /> },
          { name: 'scale', comp: (props: any) => <AnimationTestModal id="scale" {...props} /> }
        ]);

        return (
          <div>
            <button
              onClick={() => modal.open('fade', {}, { animation: { type: 'fade', duration: 200 } })}
              data-testid="open-fade-multi"
            >
              Open Fade
            </button>
            <button
              onClick={() => modal.open('scale', {}, { animation: { type: 'scale', duration: 250 } })}
              data-testid="open-scale-multi"
            >
              Open Scale
            </button>
          </div>
        );
      };

      render(
        <UIKitProvider>
          <MultiAnimationWrapper />
        </UIKitProvider>
      );

      // Open first modal with fade
      fireEvent.click(screen.getByTestId('open-fade-multi'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal-fade')).toBeInTheDocument();
      });

      // Open second modal with scale
      fireEvent.click(screen.getByTestId('open-scale-multi'));

      await waitFor(() => {
        expect(screen.getByTestId('animation-modal-scale')).toBeInTheDocument();
      });

      // Both modals should be present
      expect(screen.getByTestId('animation-modal-fade')).toBeInTheDocument();
      expect(screen.getByTestId('animation-modal-scale')).toBeInTheDocument();

      // Both animation keyframes should be injected
      expect(document.getElementById('modal-animation-fade')).toBeInTheDocument();
      expect(document.getElementById('modal-animation-scale')).toBeInTheDocument();
    });
  });
});