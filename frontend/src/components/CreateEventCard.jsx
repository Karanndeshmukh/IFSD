import React, { useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const CreateEventCard = () => {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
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
  const [saving, setSaving] = useState(false)
  // if toast provider exists, register a global helper for non-hook code to call
  // this is a small shim used by legacy code paths; ToastProvider will set window.__addToast
  

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      setError('You must be logged in to create events')
      return
    }

    // Client-side validation: date must be in future
    if (form.date && new Date(form.date) <= new Date()) {
      setError('Please choose a future date/time for the event')
      return
    }

    try {
      setSaving(true)
      await api.post('/api/events', form)
      // notify other components to refresh
      window.dispatchEvent(new Event('events:updated'))
      setForm({ title: '', description: '', date: '', location: '', maxParticipants: 10, category: 'social', pointsReward: 10 })
      setOpen(false)
      setError('')
      // use toast instead of alert if available
      if (window.__addToast) window.__addToast('Event created successfully', 'success')
      else alert('Event created successfully')
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create event'
      setError(msg)
      if (window.__addToast) window.__addToast(msg, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="create-card">
      <h3>Create Event</h3>
      {!user ? (
        <div className="muted">Please login to create events.</div>
      ) : (
        <>
          <button className="link-button" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Quick Create'}</button>
          {/* Use a modal for the create form to improve UX */}
          {open && (
            <div className="modal-wrap">
              <div className="modal-card">
                <form className="event-form" onSubmit={handleSubmit}>
                  {error && <div className="error">{error}</div>}
                  <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
                  <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
                  <input name="date" type="datetime-local" value={form.date} onChange={handleChange} required />
                  <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
                  <input name="maxParticipants" type="number" value={form.maxParticipants} onChange={handleChange} />
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option value="social">Social</option>
                    <option value="educational">Educational</option>
                    <option value="sports">Sports</option>
                    <option value="cultural">Cultural</option>
                    <option value="other">Other</option>
                  </select>
                  <input name="pointsReward" type="number" value={form.pointsReward} onChange={handleChange} />
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    <button type="submit" disabled={saving}>{saving ? 'Creating...' : 'Create Event'}</button>
                    <button type="button" className="link-button" onClick={() => setOpen(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default CreateEventCard
