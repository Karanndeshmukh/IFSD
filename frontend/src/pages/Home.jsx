import React from 'react'
import EventList from './EventList'
import Badges from '../components/Badges'
import Leaderboard from '../components/Leaderboard'
import CreateEventCard from '../components/CreateEventCard'

const Home = () => {
  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1 className="hero-title">Join community events — learn, play, and earn points</h1>
            <p className="hero-sub">Create or join local activities. Collect badges and climb the leaderboard.</p>
          </div>
          <div className="hero-card">
            <h3>Your Mission</h3>
            <p>Participate in events to earn points, unlock badges and get recognized in the community.</p>
            <div className="hero-stats">
              <div>
                <strong>10k+</strong>
                <div className="muted">Participants</div>
              </div>
              <div>
                <strong>500+</strong>
                <div className="muted">Events</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="grid-2">
          <div>
            <h2>Community Events</h2>
            <EventList />
          </div>
          <aside>
            <CreateEventCard />
            <Badges />
            <Leaderboard compact />
          </aside>
        </div>
      </div>
    </div>
  )
}

export default Home
