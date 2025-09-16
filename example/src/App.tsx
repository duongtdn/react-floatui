import React from 'react';
import { UIKit } from '@duongtdn/react-uikit';
import { Tabs } from './components/Tabs';
import { ModalDemos } from './components/ModalDemos';
import { ToastDemos } from './components/ToastDemos';


// Main App Component
function AppContent() {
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
        maxWidth: '900px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          color: '#333',
          marginBottom: '2rem'
        }}>
          🎉 React UIKit Demo
        </h1>
        <Tabs
          tabs={[
            { id: 'modal', label: 'Modal', content: <ModalDemos /> },
            { id: 'toast', label: 'Toast', content: <ToastDemos /> }
          ]}
          defaultTab="modal"
        />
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
