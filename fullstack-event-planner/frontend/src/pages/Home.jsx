import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  const adventureZones = [
    { name: 'Rhythm Realm', icon: '🎵', category: 'Music', badge: 'Melody Master' },
    { name: 'Creative Canvas', icon: '🎨', category: 'Arts & Culture', badge: 'Culture Seeker' },
    { name: 'Athletic Arena', icon: '⚽', category: 'Sports', badge: 'Sports Star' },
    { name: 'Family Fun Fort', icon: '👨‍👩‍👧‍👦', category: 'Family-Friendly', badge: 'Family Champion' },
    { name: 'Skill Sanctuary', icon: '🎯', category: 'Workshops', badge: 'Skill Collector' },
    { name: 'Wilderness Wonders', icon: '🏕️', category: 'Outdoors', badge: 'Nature Explorer' },
    { name: 'Celebration Central', icon: '🎉', category: 'Festivals', badge: 'Festival Pioneer' },
    { name: 'Hero Hub', icon: '🦸‍♂️', category: 'Volunteering', badge: 'Community Hero' },
  ];

  const featuredEvents = [
    {
      id: 1,
      title: 'Summer Music Fest',
      image: 'https://source.unsplash.com/800x600/?concert,festival',
      date: 'Sun, Aug 15',
      category: 'Music',
    },
    {
      id: 2,
      title: 'Community Art Fair',
      image: 'https://source.unsplash.com/800x600/?art,fair',
      date: 'Sun, Apr 7',
      category: 'Art',
    },
    {
      id: 3,
      title: 'Annual Fun Run 5K',
      image: 'https://source.unsplash.com/800x600/?running,community',
      date: 'Sun, Oct 28',
      category: 'Sports',
    },
    {
      id: 4,
      title: 'Harvest Community Rodeo',
      image: 'https://source.unsplash.com/800x600/?harvest,festival',
      date: 'Fri, Apr 20',
      category: 'Festival',
    },
  ];

  // Function to generate random position
  const getRandomPosition = () => {
    return {
      left: `${Math.random() * 100}%`,
      animationDuration: `${5 + Math.random() * 5}s`,
      animationDelay: `${-Math.random() * 5}s`
    };
  };

  // Create 20 particles with random positions
  const particles = Array.from({ length: 20 }, (_, index) => ({
    id: index,
    ...getRandomPosition()
  }));

  const [menuOpen, setMenuOpen] = useState(false);
  const avatarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="home-page">
      <div className="floating-particles">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              animationDuration: particle.animationDuration,
              animationDelay: particle.animationDelay
            }}
          />
        ))}
      </div>

      {/* Header - improved visual and gamified */}
      <header className="main-header">
        <div className="container header-inner">
          <div className="header-left">
            <Link to="/" className="logo-link">
              <img src="/tree-logo.svg" alt="CommunityTree Events" className="logo-img" />
              <span className="logo-text">CommunityTree</span>
              <span className="logo-sub">Events</span>
            </Link>
          </div>

          <div className="header-center">
            <nav className="main-nav">
              <Link to="/">Home</Link>
              <Link to="/events">Events</Link>
              <Link to="/discover">Discover</Link>
              <Link to="/rewards">Rewards</Link>
              <Link to="/about">About</Link>
            </nav>
            <div className="nav-underline" aria-hidden="true" />
          </div>

          <div className="header-right">
            <div className="header-search">
              <input aria-label="Search events" placeholder="Search events, locations..." />
              <button className="search-btn">🔎</button>
            </div>

            <button className="btn-icon btn-notify" title="Notifications">
              🔔
              <span className="notify-badge">3</span>
            </button>

            <Link to="/create" className="btn-primary">Create Event</Link>

            <div className="header-user" ref={avatarRef}>
              <button
                className="avatar-btn"
                title="Open profile menu"
                onClick={() => setMenuOpen(prev => !prev)}
                aria-expanded={menuOpen}
              >
                <div className="avatar small">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="User avatar" />
                  ) : (
                    <div className="avatar-placeholder">👤</div>
                  )}
                  <div className="avatar-level">5</div>
                </div>
              </button>

              {menuOpen && (
                <div className="avatar-menu" role="menu">
                  <Link to="/profile" className="menu-item" role="menuitem">Profile</Link>
                  <Link to="/settings" className="menu-item" role="menuitem">Settings</Link>
                  <Link to="/logout" className="menu-item" role="menuitem">Logout</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content container">
          <div className="hero-left">
            <h1 className="hero-title">Unlock Your Community Spirit</h1>
            <h2 className="hero-subtitle">Discover Events, Earn Rewards</h2>
            <div className="search-bar">
              <input type="text" placeholder="Search for events..." />
              <button className="search-btn">Search</button>
            </div>
          </div>
          <div className="user-profile-card">
            <div className="profile-header">
              <span>Level 5 - Community Explorer</span>
              <div className="xp-bar">
                <div className="xp-progress" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div className="profile-stats">
              <div className="spark-points">5,320 Spark</div>
              <div className="badges-earned">
                <img src="/badges/explorer.svg" alt="Explorer Badge" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Quests */}
      <section className="featured-events">
        <div className="container">
          <h2>Featured Community Events</h2>
          <div className="events-grid">
            {featuredEvents.map(event => (
              <div key={event.id} className="event-card">
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                </div>
                <div className="event-content">
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-date">{event.date}</p>
                  <a href="#" className="join-event">Join Event</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Adventure Zones */}
      <section className="adventure-zones">
        <div className="container">
          <h2>Explore Your Adventure Zones</h2>
          <div className="zones-grid">
            {adventureZones.map((zone, index) => (
              <div key={index} className="zone-card">
                <div className="zone-icon">{zone.icon}</div>
                <h3>{zone.name}</h3>
                <p>{zone.category}</p>
                <div className="zone-badge">
                  <span className="badge-icon">🏆</span>
                  <span>{zone.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section className="community-progress">
        <div className="container">
          <h2>My Community Progress</h2>
          <div className="progress-grid">
            <div className="progress-card">
              <div className="progress-icon">🎯</div>
              <h3>Events Attended</h3>
              <p className="progress-value">12</p>
            </div>
            <div className="progress-card">
              <div className="progress-icon">🏆</div>
              <h3>Badges Earned</h3>
              <p className="progress-value">7</p>
            </div>
            <div className="progress-card">
              <div className="progress-icon">✨</div>
              <h3>Spark Points</h3>
              <p className="progress-value">5,320</p>
            </div>
            <div className="progress-card">
              <div className="progress-icon">🔥</div>
              <h3>Current Streak</h3>
              <p className="progress-value">3 Weeks</p>
            </div>
          </div>
          <button className="btn-view-profile">View My Profile</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
