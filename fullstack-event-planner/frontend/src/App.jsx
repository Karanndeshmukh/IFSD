import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Home from './pages/Home'
import EventList from './pages/EventList'
import CreateEvent from './pages/CreateEvent'
import ProtectedRoute from './components/ProtectedRoute'
import LoadingSpinner from './components/LoadingSpinner'

function ErrorBoundary({ children }) {
  const [hasError, setHasError] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    if (hasError) {
      console.error('Error occurred:', error);
    }
  }, [hasError, error]);

  return (
    <React.Fragment>
      {hasError ? (
        <div className="error-boundary">
          <h2>Something went wrong!</h2>
          <p>{error?.message || 'Unknown error occurred'}</p>
          <button onClick={() => window.location.reload()}>
            Reload Page
          </button>
        </div>
      ) : (
        children
      )}
    </React.Fragment>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <div className="app-container">
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/signup" element={<Signup/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/" element={<Home/>} />
                <Route path="/events" element={<ProtectedRoute><EventList/></ProtectedRoute>} />
                <Route path="/create" element={<ProtectedRoute><CreateEvent/></ProtectedRoute>} />
              </Routes>
            </Suspense>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  )
}
