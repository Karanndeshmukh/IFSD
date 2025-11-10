import React, { useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

const EventCreate = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    maxParticipants: 10,
    category: 'social',
    pointsReward: 10,
  })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/api/events', form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event')
    }
  }

  return (
    <div className="container">
      <h2>Create Event</h2>
      {error && <div className="error">{error}</div>}
      <form className="event-form" onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
        <input name="date" type="datetime-local" value={form.date} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
        <input name="maxParticipants" type="number" value={form.maxParticipants} onChange={handleChange} required />
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="social">Social</option>
          <option value="educational">Educational</option>
          <option value="sports">Sports</option>
          <option value="cultural">Cultural</option>
          <option value="other">Other</option>
        </select>
        <input name="pointsReward" type="number" value={form.pointsReward} onChange={handleChange} />
        <button type="submit">Create</button>
      </form>
    </div>
  )
}

export default EventCreate
