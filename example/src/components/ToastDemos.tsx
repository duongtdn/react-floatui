import { useToast } from '@duongtdn/react-uikit';
import { useToastAnimationDemos } from './ToastAnimationDemos';

// Toast Components
function SimpleToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#333',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '300px',
      fontSize: '0.9rem'
    }}>
      <span style={{ flex: 1 }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: '0',
            lineHeight: 1
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

function SuccessToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#28a745',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(40, 167, 69, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '300px',
      fontSize: '0.9rem'
    }}>
      <span style={{ fontSize: '1.2rem' }}>✅</span>
      <span style={{ flex: 1 }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: '0',
            lineHeight: 1
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

function ErrorToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#dc3545',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(220, 53, 69, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '300px',
      fontSize: '0.9rem'
    }}>
      <span style={{ fontSize: '1.2rem' }}>❌</span>
      <span style={{ flex: 1 }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: '0',
            lineHeight: 1
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

function WarningToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#ffc107',
      color: '#212529',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(255, 193, 7, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '300px',
      fontSize: '0.9rem'
    }}>
      <span style={{ fontSize: '1.2rem' }}>⚠️</span>
      <span style={{ flex: 1 }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#212529',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: '0',
            lineHeight: 1
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

function InfoToast({ message, onClose, closable }: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#17a2b8',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(23, 162, 184, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '300px',
      fontSize: '0.9rem'
    }}>
      <span style={{ fontSize: '1.2rem' }}>ℹ️</span>
      <span style={{ flex: 1 }}>{message}</span>
      {closable && onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: '0',
            lineHeight: 1
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

function ActionToast({
  title,
  message,
  actionText = 'Action',
  onAction,
  onClose,
  closable
}: {
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <div style={{
      backgroundColor: '#fff',
      color: '#333',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      border: '1px solid #e9ecef',
      minWidth: '350px',
      fontSize: '0.9rem'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <h4 style={{ margin: '0', fontSize: '1rem', fontWeight: 'bold' }}>{title}</h4>
        {closable && onClose && (
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#666',
              cursor: 'pointer',
              fontSize: '1.2rem',
              padding: '0',
              lineHeight: 1
            }}
          >
            ×
          </button>
        )}
      </div>
      <p style={{ margin: '0 0 1rem 0', color: '#666' }}>{message}</p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          onClick={onAction}
          style={{
            padding: '0.5rem 1rem',
            border: 'none',
            backgroundColor: '#007bff',
            color: 'white',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 'bold'
          }}
        >
          {actionText}
        </button>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              padding: '0.5rem 1rem',
              border: '1px solid #ccc',
              backgroundColor: 'transparent',
              color: '#666',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.8rem'
            }}
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}

export function ToastDemos() {
  const toast = useToast();
  const topRightToast = useToast({ position: 'topright' });
  const bottomToast = useToast({ position: 'bottomcenter', duration: 3000 });

  // Animation demos
  const animationDemos = useToastAnimationDemos();

  // Basic toast handlers
  const handleSimpleToast = () => {
    toast.show(SimpleToast, { message: 'This is a simple toast message!' });
  };

  const handleSuccessToast = () => {
    toast.show(SuccessToast, { message: 'Operation completed successfully!' });
  };

  const handleErrorToast = () => {
    toast.show(ErrorToast, { message: 'Something went wrong! Please try again.' });
  };

  const handleWarningToast = () => {
    toast.show(WarningToast, { message: 'Warning: This action cannot be undone.' });
  };

  const handleInfoToast = () => {
    toast.show(InfoToast, { message: 'Did you know? Toasts auto-dismiss after 5 seconds!' });
  };

  const handleActionToast = () => {
    toast.show(ActionToast, {
      title: 'New Feature Available',
      message: 'Check out the new toast system!',
      actionText: 'Learn More',
      onAction: () => {
        toast.show(InfoToast, { message: 'Toasts support positioning, queuing, auto-dismiss, and custom styling!' });
      }
    });
  };

  const handleToastPositions = (position: any) => {
    toast.show(SimpleToast,
      { message: `Toast positioned at ${position}` },
      { position, duration: 3000 }
    );
  };

  const handleToastOptions = () => {
    // Show non-closable toast that doesn't queue
    toast.show(InfoToast,
      { message: 'This toast replaces others and lasts 2 seconds' },
      {
        position: 'center',
        duration: 2000,
        closable: false,
        queue: false
      }
    );
  };

  const handlePersistentToast = () => {
    toast.show(WarningToast,
      { message: 'This toast stays until you close it manually' },
      {
        position: 'bottomright',
        duration: 0, // No auto-dismiss
        closable: true
      }
    );
  };

  const handleMultipleToasts = () => {
    // Show multiple toasts with different positions
    setTimeout(() => toast.show(SuccessToast, { message: 'Toast 1: Top Left' }, { position: 'topleft' }), 0);
    setTimeout(() => toast.show(InfoToast, { message: 'Toast 2: Top Right' }, { position: 'topright' }), 200);
    setTimeout(() => toast.show(WarningToast, { message: 'Toast 3: Bottom Left' }, { position: 'bottomleft' }), 400);
    setTimeout(() => toast.show(ErrorToast, { message: 'Toast 4: Bottom Right' }, { position: 'bottomright' }), 600);
  };

  // Toast animation handlers - using animation demos
  const handleSimpleAnimationDemo = () => {
    // Simple demonstration using regular toast with animation option
    toast.show(SuccessToast, { message: 'Simple fly-in animation!' }, {
      animation: { type: 'flyin', direction: 'top', duration: 300 }
    });
	};

  const handleFadeDemo = () => {
    toast.show(InfoToast, { message: 'Smooth fade animation!' }, {
      animation: { type: 'fade', duration: 400 }
    });
  };

  const handleScaleDemo = () => {
    toast.show(WarningToast, { message: 'Scale animation!' }, {
      animation: { type: 'scale', duration: 250 }
    });
  };

  const handleTopRightToasts = () => {
    // All toasts will default to topright position
    topRightToast.show(SuccessToast, { message: 'Success in top-right!' });
    setTimeout(() => topRightToast.show(InfoToast, { message: 'Info also in top-right!' }), 1000);
  };

  const handleBottomToasts = () => {
    // All toasts will default to bottomcenter with 3s duration
    bottomToast.show(WarningToast, { message: 'Bottom warning (3s)' });
    setTimeout(() => bottomToast.show(ErrorToast, { message: 'Bottom error (3s)' }), 500);
  };

  const handleMixedDefaults = () => {
    // Show how per-call options can override defaults
    topRightToast.show(SimpleToast, { message: 'Using default topright' });
    setTimeout(() => {
      topRightToast.show(SimpleToast, { message: 'Overriding to topleft' }, { position: 'topleft' });
    }, 1000);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ color: '#333', marginBottom: '0.5rem' }}>🍞 Toast Notification System</h2>
        <p style={{ color: '#666', fontSize: '1.1rem' }}>
          Interactive notifications with positioning, animations, and auto-dismiss
        </p>
      </div>

      {/* Basic Toast Demo Section */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#333', marginBottom: '1rem' }}>Basic Toast Types</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <button
            onClick={handleSimpleToast}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#333',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            📝 Simple Toast
          </button>
          <button
            onClick={handleSuccessToast}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#28a745',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            ✅ Success Toast
          </button>
          <button
            onClick={handleErrorToast}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#dc3545',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            ❌ Error Toast
          </button>
          <button
            onClick={handleWarningToast}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#ffc107',
              color: 'black',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            ⚠️ Warning Toast
          </button>
          <button
            onClick={handleInfoToast}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#17a2b8',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            ℹ️ Info Toast
          </button>
          <button
            onClick={handleActionToast}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#6f42c1',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            🎯 Action Toast
          </button>
        </div>
      </div>

      {/* Toast Positions */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#333', marginBottom: '1rem' }}>Toast Positions</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '0.5rem',
          marginBottom: '1rem'
        }}>
          {[
            'center', 'topcenter', 'topleft', 'topright',
            'bottomcenter', 'bottomleft', 'bottomright'
          ].map(position => (
            <button
              key={position}
              onClick={() => handleToastPositions(position)}
              style={{
                padding: '0.5rem',
                border: '1px solid #ddd',
                backgroundColor: 'white',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                textTransform: 'capitalize'
              }}
            >
              {position.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Toast Options */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#333', marginBottom: '1rem' }}>Toast Configuration Options</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '0.5rem'
        }}>
          <button
            onClick={handleToastOptions}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#20c997',
              color: 'white',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            🔄 Replace Mode
          </button>
          <button
            onClick={handlePersistentToast}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#fd7e14',
              color: 'white',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            📌 Persistent Toast
          </button>
          <button
            onClick={handleMultipleToasts}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#e83e8c',
              color: 'white',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            🚀 Multiple Toasts
          </button>
        </div>
      </div>

      {/* Toast Default Configuration Demo */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#333', marginBottom: '1rem' }}>Default Configuration Demo</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem'
        }}>
          <button
            onClick={handleTopRightToasts}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#20c997',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            📍 Top Right Default
          </button>
          <button
            onClick={handleBottomToasts}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#fd7e14',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            ⏰ Bottom 3s Default
          </button>
          <button
            onClick={handleMixedDefaults}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#e83e8c',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            🔀 Override Demo
          </button>
        </div>
      </div>

      {/* Toast Animation Demo Section */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#333', marginBottom: '1rem' }}>🎬 Toast Animations</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <button
            onClick={handleSimpleAnimationDemo}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#6f42c1',
              color: 'white',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            🚁 Fly-in Animation
          </button>
          <button
            onClick={handleFadeDemo}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#20c997',
              color: 'white',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            🌫️ Fade Animation
          </button>
          <button
            onClick={handleScaleDemo}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: '#e83e8c',
              color: 'white',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            🎯 Scale Animation
          </button>
        </div>

        <h4 style={{ color: '#666', marginBottom: '0.5rem', fontSize: '1rem' }}>Advanced Animation Demos:</h4>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '0.75rem'
        }}>
          <button
            onClick={animationDemos.demoFlyInAnimations}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#007bff',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            🎪 All Directions Demo
          </button>
          <button
            onClick={animationDemos.demoFadeAnimations}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#28a745',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            ⚡ Speed Comparison
          </button>
          <button
            onClick={animationDemos.demoScaleAnimations}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#dc3545',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            📏 Scale Variations
          </button>
          <button
            onClick={animationDemos.demoAdvancedAnimations}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#fd7e14',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            🎭 Entry + Exit Combo
          </button>
          <button
            onClick={animationDemos.demoPositionedAnimations}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#6c757d',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            📍 Position Showcase
          </button>
          <button
            onClick={animationDemos.demoQueuedAnimations}
            style={{
              padding: '0.75rem',
              border: 'none',
              backgroundColor: '#17a2b8',
              color: 'white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            🎬 Animated Queue
          </button>
        </div>
      </div>

      {/* Features Info */}
      <div style={{
        padding: '1.5rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        textAlign: 'left'
      }}>
        <h3 style={{ margin: '0 0 1rem 0', color: '#333' }}>Toast System Features:</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#28a745' }}>Core Features</h4>
            <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
              <li>Simple show() API</li>
              <li>Multiple toast types</li>
              <li>Position-based stacking</li>
              <li>Auto-dismiss with configurable duration</li>
              <li>Manual close support</li>
              <li>Queue vs replace modes</li>
            </ul>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#6f42c1' }}>Configuration Options</h4>
            <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
              <li><strong>position</strong>: Screen positioning (7 positions)</li>
              <li><strong>duration</strong>: Auto-dismiss timing</li>
              <li><strong>closable</strong>: Manual close button</li>
              <li><strong>queue</strong>: Stack vs replace behavior</li>
              <li><strong>animation</strong>: Entry/exit animations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}