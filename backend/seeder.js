import dotenv from 'dotenv'
import connectDB from './config/db.js'
import User from './models/User.js'
import Event from './models/Event.js'

dotenv.config()

const seed = async () => {
  try {
    await connectDB()

    // Clear
    await User.deleteMany({})
    await Event.deleteMany({})

    // Create users
    const users = await User.create([
      { username: 'alex', email: 'alex@example.com', password: 'password123', points: 420 },
      { username: 'sam', email: 'sam@example.com', password: 'password123', points: 380 },
      { username: 'rina', email: 'rina@example.com', password: 'password123', points: 350 },
      { username: 'guest', email: 'guest@example.com', password: 'password123', points: 50 },
    ])

    // Create events
    const events = [
      {
        title: 'Community Clean Up',
        description: 'Join neighbors to clean the park.',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
        location: 'Central Park',
        creator: users[0]._id,
        maxParticipants: 50,
        category: 'social',
        pointsReward: 20,
      },
      {
        title: 'Local Coding Workshop',
        description: 'A friendly workshop for beginners.',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
        location: 'Community Center',
        creator: users[1]._id,
        maxParticipants: 30,
        category: 'educational',
        pointsReward: 30,
      },
      {
        title: 'Saturday Soccer',
        description: 'Casual soccer match.',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
        location: 'East Field',
        creator: users[2]._id,
        maxParticipants: 22,
        category: 'sports',
        pointsReward: 15,
      },
    ]

    const created = await Event.create(events)

    console.log('Seeded users and events')
    process.exit()
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

seed()
