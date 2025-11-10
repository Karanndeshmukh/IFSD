import React, { useState } from 'react'
import api from '../services/api'
import { useNavigate, Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function CreateEvent(){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const validateForm = () => {
    if (title.trim().length < 3) {
      setError('Title must be at least 3 characters long')
      return false
    }
    if (!date) {
      setError('Please select a valid date and time')
      return false
    }
    if (new Date(date) < new Date()) {
      setError('Event date must be in the future')
      return false
    }
    return true
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    setError(null)

    try {
      await api.post('/events', {
        title: title.trim(),
        description: description.trim(),
        date,
        location: location.trim()
      })
      navigate('/events')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="container">
      <h2>Create Event</h2>
      {error && <ErrorMessage message={error} />}
      
      <form onSubmit={submit}>
        <div>
          <label>Title</label>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter event title"
            minLength={3}
            required
          />
        </div>
        
        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Describe your event"
            rows={4}
          />
        </div>
        
        <div>
          <label>Date and Time</label>
          <input
            value={date}
            onChange={e => setDate(e.target.value)}
            type="datetime-local"
            min={new Date().toISOString().slice(0, 16)}
            required
          />
        </div>
        
        <div>
          <label>Location</label>
          <input
            value={location}
            onChange={e => setLocation(e.target.value)}
            placeholder="Event location"
          />
        </div>

        <div style={{ marginTop: 20 }}>
          <button type="submit" disabled={loading}>
            Create Event
          </button>
          <Link to="/events" style={{ marginLeft: 10 }}>
            <button type="button" style={{ backgroundColor: '#666' }}>
              Cancel
            </button>
          </Link>
        </div>
      </form>
    </div>
  )
}
