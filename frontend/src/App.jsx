import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import EventCreate from './pages/EventCreate'
import Leaderboard from './components/Leaderboard'
import Toasts from './components/Toasts'
import { ToastProvider } from './context/ToastContext'

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <div className="app-root">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/events/create"
                element={
                  <ProtectedRoute>
                    <EventCreate />
                  </ProtectedRoute>
                }
              />
              <Route path="/leaderboard" element={<Leaderboard />} />
            </Routes>
          </main>
          <Toasts />
        </div>
      </AuthProvider>
    </ToastProvider>
  )
}

export default App
