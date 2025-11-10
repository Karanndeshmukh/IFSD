const base = 'http://localhost:5000/api'

const run = async () => {
  try {
    const email = `test+${Date.now()}@example.com`
    const password = 'Password123!'

    console.log('1) Signing up user', email)
    let res = await fetch(`${base}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Smoke Tester', email, password })
    })
    const signup = await res.json()
    console.log(' signup:', res.status, signup)

    console.log('2) Logging in')
    res = await fetch(`${base}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    const login = await res.json()
    console.log(' login:', res.status, login)

    const token = login.token
    if (!token) {
      console.error('No token received, aborting')
      process.exit(2)
    }

    console.log('3) Creating an event')
    res = await fetch(`${base}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title: 'Smoke Test Event', description: 'Auto-created event', date: new Date().toISOString(), location: 'Virtual' })
    })
    const created = await res.json()
    console.log(' create event:', res.status, created)

    console.log('4) Fetching events')
    res = await fetch(`${base}/events`, { headers: { Authorization: `Bearer ${token}` } })
    const events = await res.json()
    console.log(' events:', res.status, Array.isArray(events) ? `${events.length} items` : events)

    console.log('\nSmoke test completed successfully')
    process.exit(0)
  } catch (err) {
    console.error('Smoke test failed:', err)
    process.exit(1)
  }
}

run()
