import React from 'react'

const Badge = ({ name, desc, color }) => (
  <div className="badge" style={{ background: color }}>
    <div className="badge-name">{name}</div>
    <div className="badge-desc">{desc}</div>
  </div>
)

const Badges = () => {
  const demo = [
    { name: 'First Event', desc: 'Created your first event', color: 'linear-gradient(135deg,#f97316,#fb7185)' },
    { name: 'Social Butterfly', desc: 'Joined 5 social events', color: 'linear-gradient(135deg,#06b6d4,#3b82f6)' },
    { name: 'Community Helper', desc: 'Volunteered 3 times', color: 'linear-gradient(135deg,#65a30d,#a3e635)' },
  ]

  return (
    <div className="badges">
      <h3>Badges</h3>
      <div className="badge-list">
        {demo.map(b => (
          <Badge key={b.name} {...b} />
        ))}
      </div>
    </div>
  )
}

export default Badges
