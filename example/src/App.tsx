import React from 'react';
import { UIKit, useModal, useModalInstance } from '@duongtdn/react-uikit';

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

// Main App Component
function AppContent() {
  const modal = useModal([
    { name: 'dialog', comp: DialogModal },
    { name: 'alert', comp: AlertModal }
  ]);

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
        maxWidth: '600px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          color: '#333',
          marginBottom: '1rem'
        }}>
          🎉 React UIKit Modal Demo
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: '#666',
          marginBottom: '2rem'
        }}>
          Test the modal functionality with the buttons below
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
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

        {result && (
          <div style={{
            padding: '1rem',
            backgroundColor: '#e8f5e8',
            borderRadius: '4px',
            border: '1px solid #4ade80',
            marginTop: '1rem'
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
          marginTop: '2rem',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
          textAlign: 'left'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>Features Demonstrated:</h3>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666' }}>
            <li>Promise-based modal API</li>
            <li>Modal registration with useModal hook</li>
            <li>useModalInstance for resolve/reject</li>
            <li>Portal-based rendering</li>
            <li>Multiple modal types</li>
            <li>Modal stacking (try opening multiple)</li>
          </ul>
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
