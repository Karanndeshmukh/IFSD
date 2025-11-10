import React, { useEffect, useState } from 'react'
import api from '../services/api'

const EventList = () => {
  const [events, setEvents] = useState([])
  const [error, setError] = useState('')

  const fetchEvents = async () => {
    try {
      const res = await api.get('/api/events')
      setEvents(res.data)
    } catch (err) {
      setError('Failed to load events')
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  useEffect(() => {
    const handler = () => fetchEvents()
    window.addEventListener('events:updated', handler)
    return () => window.removeEventListener('events:updated', handler)
  }, [])

  const handleJoin = async (id) => {
    try {
      await api.post(`/api/events/${id}/join`)
      fetchEvents()
      alert('Joined event! You earned points.')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to join')
    }
  }

  return (
    <div className="event-list">
      {error && <div className="error">{error}</div>}
      {events.length === 0 ? (
        <p>No events yet.</p>
      ) : (
        events.map(ev => (
          <div key={ev._id} className="event-card">
            <h3>{ev.title}</h3>
            <p>{ev.description}</p>
            <p><strong>Date:</strong> {new Date(ev.date).toLocaleString()}</p>
            <p><strong>Location:</strong> {ev.location}</p>
            <p><strong>Category:</strong> {ev.category}</p>
            <p><strong>Participants:</strong> {ev.participants.length}/{ev.maxParticipants}</p>
            <button onClick={() => handleJoin(ev._id)} disabled={ev.participants.length >= ev.maxParticipants}>Join</button>
          </div>
        ))
      )}
    </div>
  )
}

export default EventList
