import React from 'react';
import { UIKit, useModal, useModalInstance, useToast } from '@duongtdn/react-uikit';
import { useToastAnimationDemos } from './ToastAnimationDemos';

// Dialog Modal Component
function DialogModal({ message }: { message: string }) {
  const modal = useModalInstance();

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
      maxWidth: '400px',
      width: '90%',
      textAlign: 'center'
    }}>
      <h2 style={{
        margin: '0 0 1rem 0',
        color: '#333'
      }}>
        Confirmation
      </h2>
      <p style={{
        margin: '0 0 2rem 0',
        color: '#666',
        fontSize: '1.1rem'
      }}>
        {message}
      </p>
      <div style={{
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center'
      }}>
        <button
          onClick={() => modal.reject('no')}
          style={{
            padding: '0.75rem 1.5rem',
            border: '1px solid #ddd',
            backgroundColor: 'white',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          No
        </button>
        <button
          onClick={() => modal.resolve('yes')}
          style={{
            padding: '0.75rem 1.5rem',
            border: 'none',
            backgroundColor: '#007bff',
            color: 'white',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Yes
        </button>
      </div>
    </div>
  );
}

// Alert Modal Component
function AlertModal({ title, message, variant = 'info' }: {
  title: string;
  message: string;
  variant?: 'info' | 'success' | 'warning' | 'error'
}) {
  const modal = useModalInstance();

  const getVariantColor = () => {
    switch (variant) {
      case 'success': return '#28a745';
      case 'warning': return '#ffc107';
      case 'error': return '#dc3545';
      default: return '#007bff';
    }
  };

  const getVariantEmoji = () => {
    switch (variant) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  };

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
      maxWidth: '400px',
      width: '90%',
      textAlign: 'center'
    }}>
      <div style={{
        fontSize: '3rem',
        marginBottom: '1rem'
      }}>
        {getVariantEmoji()}
      </div>
      <h2 style={{
        margin: '0 0 1rem 0',
        color: getVariantColor()
      }}>
        {title}
      </h2>
      <p style={{
        margin: '0 0 2rem 0',
        color: '#666',
        fontSize: '1.1rem'
      }}>
        {message}
      </p>
      <button
        onClick={() => modal.resolve('ok')}
        style={{
          padding: '0.75rem 2rem',
          border: 'none',
          backgroundColor: getVariantColor(),
          color: 'white',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem'
        }}
      >
        OK
      </button>
    </div>
  );
}

// Feature Demo Modal
function FeatureDemoModal({ feature }: { feature: string }) {
  const modal = useModalInstance();

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
      maxWidth: '500px',
      width: '90%',
      textAlign: 'center',
      border: '2px solid #007bff'
    }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎯</div>
      <h2 style={{
        margin: '0 0 1rem 0',
        color: '#007bff',
        fontSize: '1.8rem'
      }}>
        Feature: {feature}
      </h2>
      <p style={{
        margin: '0 0 2rem 0',
        color: '#666',
        fontSize: '1.1rem',
        lineHeight: '1.5'
      }}>
        This modal demonstrates the <strong>{feature}</strong> option.
        Try different interactions to see how it behaves!
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          onClick={() => modal.resolve('understood')}
          style={{
            padding: '1rem 2rem',
            border: 'none',
            backgroundColor: '#007bff',
            color: 'white',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          Got it! ✨
        </button>
        <button
          onClick={() => modal.reject('cancel')}
          style={{
            padding: '1rem 2rem',
            border: '2px solid #007bff',
            backgroundColor: 'transparent',
            color: '#007bff',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// Long Content Modal for Scroll Demo
function LongContentModal() {
  const modal = useModalInstance();

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
      maxWidth: '600px',
      width: '90%',
      maxHeight: '80vh',
      overflow: 'auto',
      border: '2px solid #28a745'
    }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>📜</div>
      <h2 style={{
        margin: '0 0 1rem 0',
        color: '#28a745',
        fontSize: '1.8rem',
        textAlign: 'center'
      }}>
        Long Content Modal
      </h2>
      <p style={{
        margin: '0 0 1rem 0',
        color: '#666',
        fontSize: '1rem',
        lineHeight: '1.6',
        textAlign: 'center'
      }}>
        This modal contains a lot of content to demonstrate scrolling behavior.
        The modal content is scrollable while the background page scroll is prevented.
      </p>

      <div style={{ textAlign: 'left', margin: '2rem 0' }}>
        <h3 style={{ color: '#28a745', marginBottom: '1rem' }}>Features Demonstrated:</h3>
        <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
          <li><strong>Modal Scroll:</strong> This modal content is independently scrollable</li>
          <li><strong>Background Lock:</strong> Page scroll is prevented while modal is open</li>
          <li><strong>Responsive Height:</strong> Modal adapts to content but respects viewport limits</li>
          <li><strong>Smooth UX:</strong> Natural scrolling experience within the modal</li>
        </ul>

        <h3 style={{ color: '#28a745', margin: '2rem 0 1rem 0' }}>Lorem Ipsum Content:</h3>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
          fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
          laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
          architecto beatae vitae dicta sunt explicabo.
        </p>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
          consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
        </p>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci
          velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam
          aliquam quaerat voluptatem.
        </p>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam,
          nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui
          in ea voluptate velit esse quam nihil molestiae consequatur.
        </p>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium
          voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint
          occaecati cupiditate non provident.
        </p>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum
          fuga. Et harum quidem rerum facilis est et expedita distinctio.
        </p>
      </div>

      <div style={{
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        flexWrap: 'wrap',
        padding: '1rem 0',
        borderTop: '1px solid #eee',
        marginTop: '2rem'
      }}>
        <button
          onClick={() => modal.resolve('finished-reading')}
          style={{
            padding: '1rem 2rem',
            border: 'none',
            backgroundColor: '#28a745',
            color: 'white',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          ✅ Done Reading
        </button>
        <button
          onClick={() => modal.reject('closed')}
          style={{
            padding: '1rem 2rem',
            border: '2px solid #28a745',
            backgroundColor: 'transparent',
            color: '#28a745',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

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

// Main App Component
function AppContent() {
  const modal = useModal([
    { name: 'dialog', comp: DialogModal as any },
    { name: 'alert', comp: AlertModal as any },
    { name: 'feature', comp: FeatureDemoModal as any },
    { name: 'longContent', comp: LongContentModal as any }
  ]);

  const toast = useToast();
  const topRightToast = useToast({ position: 'topright' });
  const bottomToast = useToast({ position: 'bottomcenter', duration: 3000 });

  // Animation demos
  const animationDemos = useToastAnimationDemos();

  const [result, setResult] = React.useState<string>('');

  const handleDialog = async () => {
    try {
      const answer = await modal.open('dialog', {
        message: 'Do you want to use React UIKit?'
      });
      setResult(`Dialog result: ${answer}`);

      // Show success alert
      await modal.open('alert', {
        title: 'Success!',
        message: `You selected: ${answer}`,
        variant: 'success'
      });
    } catch (error) {
      setResult(`Dialog cancelled: ${error}`);
    }
  };

  const handleAlert = async (variant: 'info' | 'success' | 'warning' | 'error') => {
    const messages = {
      info: { title: 'Information', message: 'This is an informational alert.' },
      success: { title: 'Great!', message: 'Operation completed successfully!' },
      warning: { title: 'Warning', message: 'Please proceed with caution.' },
      error: { title: 'Error', message: 'Something went wrong!' }
    };

    await modal.open('alert', {
      ...messages[variant],
      variant
    });
  };

  // Modal Options Demos
  const handleBlurDemo = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Blur Background (5px)' },
        { blurBackground: 5 }
      );
      setResult(`Blur demo: ${result}`);
    } catch (error) {
      setResult(`Blur demo cancelled: ${error}`);
    }
  };

  const handleNoOverlayDemo = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'No Overlay' },
        { overlay: false }
      );
      setResult(`No overlay demo: ${result}`);
    } catch (error) {
      setResult(`No overlay demo cancelled: ${error}`);
    }
  };

  const handleCustomOverlayDemo = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Custom Red Overlay' },
        { overlay: { color: '255, 0, 0', opacity: 0.7 } }
      );
      setResult(`Custom overlay demo: ${result}`);
    } catch (error) {
      setResult(`Custom overlay demo cancelled: ${error}`);
    }
  };

  const handleLongContentDemo = async () => {
    try {
      const result = await modal.open('longContent', {});
      setResult(`Long content demo: ${result}`);
    } catch (error) {
      setResult(`Long content demo cancelled: ${error}`);
    }
  };

  const handleAllowScrollDemo = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Allow Scroll' },
        { preventScroll: false }
      );
      setResult(`Allow scroll demo: ${result}`);
    } catch (error) {
      setResult(`Allow scroll demo cancelled: ${error}`);
    }
  };

  const handleCombinedDemo = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Combined: Blur + Custom Overlay + ESC + Outside Click' },
        {
          blurBackground: 3,
          overlay: { color: '128, 0, 128', opacity: 0.6 },
          closeOnEsc: true,
          closeOnClickOutside: true
        }
      );
      setResult(`Combined demo: ${result}`);
    } catch (error) {
      setResult(`Combined demo cancelled: ${error}`);
    }
  };

  // Animation demos
  const handleFadeAnimation = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Fade Animation (300ms)' },
        {
          animation: { type: 'fade', duration: 300 },
          closeOnEsc: true
        }
      );
      setResult(`Fade animation demo: ${result}`);
    } catch (error) {
      setResult(`Fade animation demo cancelled: ${error}`);
    }
  };

  const handleFloatUpAnimation = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Float Up Animation (400ms)' },
        {
          animation: { type: 'float', direction: 'up', duration: 400 },
          closeOnEsc: true
        }
      );
      setResult(`Float up animation demo: ${result}`);
    } catch (error) {
      setResult(`Float up animation demo cancelled: ${error}`);
    }
  };

  const handleFloatDownAnimation = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Float Down Animation (350ms)' },
        {
          animation: { type: 'float', direction: 'down', duration: 300 },
          closeOnEsc: true
        }
      );
      setResult(`Float down animation demo: ${result}`);
    } catch (error) {
      setResult(`Float down animation demo cancelled: ${error}`);
    }
  };

  const handleScaleAnimation = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Scale Animation (250ms)' },
        {
          animation: { type: 'scale', duration: 250 },
          closeOnEsc: true
        }
      );
      setResult(`Scale animation demo: ${result}`);
    } catch (error) {
      setResult(`Scale animation demo cancelled: ${error}`);
    }
  };

  const handleFastAnimation = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Fast Fade Animation (100ms)' },
        {
          animation: { type: 'fade', duration: 100 },
          closeOnEsc: true
        }
      );
      setResult(`Fast animation demo: ${result}`);
    } catch (error) {
      setResult(`Fast animation demo cancelled: ${error}`);
    }
  };

  const handleSlowAnimation = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Slow Scale Animation (800ms)' },
        {
          animation: { type: 'scale', duration: 800 },
          closeOnEsc: true
        }
      );
      setResult(`Slow animation demo: ${result}`);
    } catch (error) {
      setResult(`Slow animation demo cancelled: ${error}`);
    }
  };

  // Toast handlers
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
        modal.open('alert', {
          title: 'Toast Features',
          message: 'Toasts support positioning, queuing, auto-dismiss, and custom styling!',
          variant: 'info'
        });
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

  const handleEscEnabledDemo = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'ESC Close Enabled' },
        { closeOnEsc: true }
      );
      setResult(`ESC enabled demo: ${result}`);
    } catch (error) {
      setResult(`ESC enabled demo cancelled: ${error}`);
    }
  };

  const handleOutsideClickEnabledDemo = async () => {
    try {
      const result = await modal.open('feature',
        { feature: 'Outside Click Close Enabled' },
        { closeOnClickOutside: true }
      );
      setResult(`Outside click enabled demo: ${result}`);
    } catch (error) {
      setResult(`Outside click enabled demo cancelled: ${error}`);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif',
      padding: '2rem'
    }}>
      <div style={{
        textAlign: 'center',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '800px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          color: '#333',
          marginBottom: '1rem'
        }}>
          🎉 React UIKit Demo
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: '#666',
          marginBottom: '2rem'
        }}>
          Test the modal and toast functionality with the buttons below
        </p>

        {/* Basic Modal Tests */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>Basic Modals</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1rem'
          }}>
            <button
              onClick={handleDialog}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#007bff',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              Show Dialog
            </button>
            <button
              onClick={() => handleAlert('info')}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#17a2b8',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              Info Alert
            </button>
            <button
              onClick={() => handleAlert('success')}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#28a745',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              Success Alert
            </button>
            <button
              onClick={() => handleAlert('warning')}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#ffc107',
                color: 'black',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              Warning Alert
            </button>
            <button
              onClick={() => handleAlert('error')}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#dc3545',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              Error Alert
            </button>
          </div>
        </div>

        {/* Toast Demo Section */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>🍞 Toast Notifications</h3>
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

          <h4 style={{ color: '#666', marginBottom: '0.5rem', fontSize: '1rem' }}>Toast Positions:</h4>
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

          <h4 style={{ color: '#666', marginBottom: '0.5rem', fontSize: '1rem' }}>Toast Options:</h4>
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
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>Toast Default Configuration</h3>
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

        {/* NEW: Toast Animation Demo Section */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>🎬 Toast Animations (NEW!)</h3>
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

        {/* Modal Options Tests */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>Modal Options Demo</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem'
          }}>
            <button
              onClick={handleBlurDemo}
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
              🌀 Blur Background
            </button>
            <button
              onClick={handleNoOverlayDemo}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#20c997',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}
            >
              👻 No Overlay
            </button>
            <button
              onClick={handleCustomOverlayDemo}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#e83e8c',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}
            >
              🎨 Custom Overlay
            </button>
            <button
              onClick={handleLongContentDemo}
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
              � Long Content & Scroll
            </button>
            <button
              onClick={handleEscEnabledDemo}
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
              ⌨️ ESC Close Enabled
            </button>
            <button
              onClick={handleOutsideClickEnabledDemo}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#0dcaf0',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}
            >
              👆 Outside Click Enabled
            </button>
            <button
              onClick={handleAllowScrollDemo}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#198754',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}
            >
              📜 Allow Scroll
            </button>
            <button
              onClick={handleCombinedDemo}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#495057',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}
            >
              🎯 Combined Options
            </button>
          </div>
        </div>

        {/* Animation Tests */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>🎬 Animation Demo</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem'
          }}>
            <button
              onClick={handleFadeAnimation}
              style={{
                padding: '1rem',
                border: 'none',
                backgroundColor: '#007bff',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}
            >
              🌫️ Fade Animation
            </button>
            <button
              onClick={handleFloatUpAnimation}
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
              ⬆️ Float Up Animation
            </button>
            <button
              onClick={handleFloatDownAnimation}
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
              ⬇️ Float Down Animation
            </button>
            <button
              onClick={handleScaleAnimation}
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
              🔍 Scale Animation
            </button>
            <button
              onClick={handleFastAnimation}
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
              ⚡ Fast Animation (100ms)
            </button>
            <button
              onClick={handleSlowAnimation}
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
              🐌 Slow Animation (800ms)
            </button>
          </div>
        </div>

        {result && (
          <div style={{
            padding: '1rem',
            backgroundColor: '#e8f5e8',
            borderRadius: '4px',
            border: '1px solid #4ade80',
            marginBottom: '2rem'
          }}>
            <p style={{
              margin: 0,
              fontSize: '0.9rem',
              color: '#059669',
              fontFamily: 'monospace'
            }}>
              Last result: {result}
            </p>
          </div>
        )}

        <div style={{
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
          textAlign: 'left'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>Features Demonstrated:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div>
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#007bff' }}>Modal System</h4>
              <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
                <li>Promise-based modal API</li>
                <li>Modal registration with useModal</li>
                <li>useModalInstance for resolve/reject</li>
                <li>Portal-based rendering</li>
                <li>Multiple modal types</li>
                <li>Modal stacking</li>
              </ul>
            </div>
            <div>
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#28a745' }}>Toast System</h4>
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
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#6f42c1' }}>Options & Animations</h4>
              <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
                <li><strong>blurBackground</strong>: Background blur effect</li>
                <li><strong>overlay</strong>: Custom/disabled overlay</li>
                <li><strong>preventScroll</strong>: Body scroll control</li>
                <li><strong>closeOnEsc/Outside</strong>: Close behaviors</li>
                <li><strong>animation</strong>: Entrance/exit animations</li>
                <li><strong>position</strong>: Toast screen positioning</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Additional content to make page scrollable */}
        <div style={{
          marginTop: '3rem',
          padding: '2rem',
          backgroundColor: '#e9ecef',
          borderRadius: '8px',
          textAlign: 'left'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#495057' }}>Scroll Demo Section</h3>
          <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
            This section contains additional content to make the page scrollable. When you open the
            "Long Content & Scroll" modal, you'll notice that this page's scroll is locked while
            the modal content remains independently scrollable.
          </p>
          <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
            fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <div style={{
            padding: '1rem',
            backgroundColor: '#ffffff',
            borderRadius: '4px',
            border: '1px solid #ced4da',
            marginTop: '1rem'
          }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#28a745' }}>💡 Try This:</h4>
            <ol style={{ paddingLeft: '1.5rem', lineHeight: '1.6' }}>
              <li>Scroll down this page to see more content</li>
              <li>Click "📜 Long Content & Scroll" to open the modal</li>
              <li>Notice how the background scroll is locked</li>
              <li>Scroll within the modal content to read more</li>
              <li>Close the modal and see background scroll restored</li>
            </ol>
          </div>
        </div>

        <div style={{
          marginTop: '2rem',
          padding: '2rem',
          backgroundColor: '#fff3cd',
          borderRadius: '8px',
          border: '1px solid #ffeaa7'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#856404' }}>More Content Below</h3>
          <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
            This is even more content to demonstrate the scroll behavior. The modal system
            prevents the background from scrolling while keeping the modal content scrollable.
          </p>
          <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
            laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
            architecto beatae vitae dicta sunt explicabo.
          </p>
          <p style={{ lineHeight: '1.6' }}>
            This demonstrates how the UIKit maintains a good user experience by preventing
            accidental page scrolling while allowing natural interaction within the modal.
          </p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <UIKit.Provider>
      <AppContent />
    </UIKit.Provider>
  );
}

export default App;
