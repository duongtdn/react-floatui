import { useToast } from '@duongtdn/react-uikit';

// Enhanced toast components for animation demos
export function AnimatedSuccessToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#28a745',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      boxShadow: '0 8px 24px rgba(40, 167, 69, 0.4)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '320px',
      fontSize: '0.9rem',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1rem'
      }}>
        ✅
      </div>
      <span style={{ flex: 1, fontWeight: '500' }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.4rem',
            padding: '0',
            lineHeight: 1,
            opacity: 0.8,
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
        >
          ×
        </button>
      )}
    </div>
  );
}

export function AnimatedInfoToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#17a2b8',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      boxShadow: '0 8px 24px rgba(23, 162, 184, 0.4)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '320px',
      fontSize: '0.9rem',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1rem'
      }}>
        ℹ️
      </div>
      <span style={{ flex: 1, fontWeight: '500' }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.4rem',
            padding: '0',
            lineHeight: 1,
            opacity: 0.8,
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
        >
          ×
        </button>
      )}
    </div>
  );
}

export function AnimatedWarningToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#ffc107',
      color: '#212529',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      boxShadow: '0 8px 24px rgba(255, 193, 7, 0.4)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '320px',
      fontSize: '0.9rem',
      border: '2px solid rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1rem'
      }}>
        ⚠️
      </div>
      <span style={{ flex: 1, fontWeight: '500' }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#212529',
            cursor: 'pointer',
            fontSize: '1.4rem',
            padding: '0',
            lineHeight: 1,
            opacity: 0.8,
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
        >
          ×
        </button>
      )}
    </div>
  );
}

export function AnimatedErrorToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#dc3545',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      boxShadow: '0 8px 24px rgba(220, 53, 69, 0.4)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '320px',
      fontSize: '0.9rem',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1rem'
      }}>
        ❌
      </div>
      <span style={{ flex: 1, fontWeight: '500' }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.4rem',
            padding: '0',
            lineHeight: 1,
            opacity: 0.8,
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
        >
          ×
        </button>
      )}
    </div>
  );
}

export function GradientToast({ message, type = 'info', onClose, closable }: {
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  onClose?: () => void;
  closable?: boolean;
  [key: string]: any;
}) {
  const getGradient = () => {
    switch (type) {
      case 'success':
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      case 'warning':
        return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
      case 'error':
        return 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
      default:
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success': return '🎉';
      case 'warning': return '🔥';
      case 'error': return '⚡';
      default: return '✨';
    }
  };

  return (
    <div style={{
      background: getGradient(),
      color: 'white',
      padding: '1.25rem 1.75rem',
      borderRadius: '16px',
      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      minWidth: '350px',
      fontSize: '1rem',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(20px)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)',
        transform: 'translateX(-100%)',
        animation: 'shimmer 2s infinite'
      }} />
      <div style={{
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        zIndex: 1
      }}>
        {getIcon()}
      </div>
      <span style={{ flex: 1, fontWeight: '600', zIndex: 1 }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: '4px 8px',
            borderRadius: '50%',
            lineHeight: 1,
            zIndex: 1,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          ×
        </button>
      )}
      <style>
        {`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}
      </style>
    </div>
  );
}

// Animation demo hooks
export function useToastAnimationDemos() {
  const basicToast = useToast();

  const demoFlyInAnimations = () => {
    const directions = ['top', 'left', 'right', 'bottom'] as const;
    const toastComponents = [AnimatedSuccessToast, AnimatedInfoToast, AnimatedWarningToast, AnimatedErrorToast];
    const messages = [
      'Flying in from top! 🚁',
      'Sliding from left! ⬅️',
      'Coming from right! ➡️',
      'Rising from bottom! ⬆️'
    ];

    directions.forEach((direction, index) => {
      setTimeout(() => {
        basicToast.show(
          toastComponents[index],
          { message: messages[index] },
          {
            animation: {
              type: 'flyin',
              direction,
              duration: 350
            },
            position: 'topcenter'
          }
        );
      }, index * 600);
    });
  };

  const demoFadeAnimations = () => {
    const durations = [200, 400, 600, 800];
    const messages = [
      'Quick fade (200ms) ⚡',
      'Normal fade (400ms) 😊',
      'Slow fade (600ms) 🐌',
      'Very slow fade (800ms) 🦥'
    ];

    durations.forEach((duration, index) => {
      setTimeout(() => {
        basicToast.show(
          AnimatedInfoToast,
          { message: messages[index] },
          {
            animation: {
              type: 'fade',
              duration
            },
            position: 'topright'
          }
        );
      }, index * 1000);
    });
  };

  const demoScaleAnimations = () => {
    const durations = [150, 300, 500];
    const toastComponents = [AnimatedSuccessToast, AnimatedWarningToast, AnimatedErrorToast];
    const messages = [
      'Fast scale! 🎯',
      'Medium scale! 🎪',
      'Slow scale! 🎭'
    ];

    durations.forEach((duration, index) => {
      setTimeout(() => {
        basicToast.show(
          toastComponents[index],
          { message: messages[index] },
          {
            animation: {
              type: 'scale',
              duration
            },
            position: 'bottomcenter'
          }
        );
      }, index * 700);
    });
  };

  const demoAdvancedAnimations = () => {
    // Custom entry and exit combinations
    const configs = [
      {
        entry: { type: 'scale' as const, duration: 300 },
        exit: { type: 'flyin' as const, direction: 'top' as const, duration: 200 },
        message: 'Scale in → Fly out top! 🎪➡️🚁'
      },
      {
        entry: { type: 'flyin' as const, direction: 'left' as const, duration: 400 },
        exit: { type: 'fade' as const, duration: 300 },
        message: 'Fly in left → Fade out! ⬅️➡️🌫️'
      },
      {
        entry: { type: 'fade' as const, duration: 500 },
        exit: { type: 'scale' as const, duration: 250 },
        message: 'Fade in → Scale out! 🌫️➡️🎯'
      }
    ];

    configs.forEach((config, index) => {
      setTimeout(() => {
        basicToast.show(
          AnimatedSuccessToast,
          { message: config.message },
          {
            animation: {
              entry: config.entry,
              exit: config.exit
            },
            position: 'bottomright',
            duration: 3000 // Keep visible longer to see exit animation
          }
        );
      }, index * 1200);
    });
  };

  const demoPositionedAnimations = () => {
    const positions = [
      'topleft', 'topcenter', 'topright',
      'bottomleft', 'bottomcenter', 'bottomright'
    ] as const;

    const animations = [
      { type: 'flyin' as const, direction: 'left' as const },
      { type: 'flyin' as const, direction: 'top' as const },
      { type: 'flyin' as const, direction: 'right' as const },
      { type: 'flyin' as const, direction: 'left' as const },
      { type: 'flyin' as const, direction: 'bottom' as const },
      { type: 'flyin' as const, direction: 'right' as const }
    ];

    positions.forEach((position, index) => {
      setTimeout(() => {
        basicToast.show(
          AnimatedInfoToast,
          { message: `Animated in ${position.toUpperCase()}!` },
          {
            animation: {
              ...animations[index],
              duration: 400
            },
            position,
            duration: 4000
          }
        );
      }, index * 300);
    });
  };

  const demoQueuedAnimations = () => {
    // Show multiple toasts with staggered animations
    for (let i = 1; i <= 6; i++) {
      setTimeout(() => {
        basicToast.show(
          AnimatedSuccessToast,
          {
            message: `Queued animated toast #${i}`,
          },
          {
            animation: {
              type: 'flyin',
              direction: 'top',
              duration: 300
            },
            position: 'topcenter',
            duration: 2000
          }
        );
      }, i * 400);
    }
  };

  return {
    demoFlyInAnimations,
    demoFadeAnimations,
    demoScaleAnimations,
    demoAdvancedAnimations,
    demoPositionedAnimations,
    demoQueuedAnimations
  };
}