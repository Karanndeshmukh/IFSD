import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const { user, logout } = useAuth()

  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand">EventPlanner</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          {user ? (
            <>
              <Link to="/events/create">Create Event</Link>
              <span className="points">Points: {user.points || 0}</span>
              <button onClick={logout} className="link-button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
