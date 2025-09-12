function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '600px'
      }}>
        <h1 style={{
          fontSize: '3rem',
          color: '#333',
          marginBottom: '1rem'
        }}>
          🎉 Welcome to React UIKit!
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: '#666',
          marginBottom: '1.5rem'
        }}>
          Development server is running with hot-reloading enabled.
        </p>
        <p style={{
          fontSize: '1rem',
          color: '#888'
        }}>
          Try editing this file and see the changes instantly!
        </p>
        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          backgroundColor: '#e8f5e8',
          borderRadius: '4px',
          border: '1px solid #4ade80'
        }}>
          <p style={{
            margin: 0,
            fontSize: '0.9rem',
            color: '#059669'
          }}>
            ✅ TypeScript compilation working<br/>
            ✅ Hot-reloading active<br/>
            ✅ Development environment ready
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
