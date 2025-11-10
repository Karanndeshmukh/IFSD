import React, { useEffect, useState } from 'react'
import api from '../services/api'

const Leaderboard = ({ compact }) => {
  const [leaders, setLeaders] = useState([])

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const res = await api.get('/api/auth/leaders')
        setLeaders(res.data)
      } catch (err) {
        // If endpoint not available yet, show demo data
        setLeaders([
          { _id: '1', username: 'Alex', points: 420 },
          { _id: '2', username: 'Sam', points: 380 },
          { _id: '3', username: 'Rina', points: 350 },
        ])
      }
    }
    fetchLeaders()
  }, [])

  return (
    <div className={`leaderboard ${compact ? 'compact' : ''}`}>
      <h3>Leaderboard</h3>
      <ol>
        {leaders.map((u, idx) => (
          <li key={u._id} className={`leader ${idx === 0 ? 'top' : ''}`}>
            <div className="rank">#{idx + 1}</div>
            <div className="info">
              <div className="username">{u.username}</div>
              <div className="points">{u.points} pts</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Leaderboard
