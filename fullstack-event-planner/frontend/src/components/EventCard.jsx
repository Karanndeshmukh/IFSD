import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EventCard = ({ event }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div
      className={`card ${isHovered ? 'card-hover' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/events/${event._id}`)}
      style={{ cursor: 'pointer' }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">{event.title}</h3>
        <span className="badge">{event.category}</span>
      </div>
      
      <p className="text-gray-600 mb-4">{event.description}</p>
      
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-4">
          <span>
            <i className="far fa-calendar"></i> {formatDate(event.date)}
          </span>
          <span>
            <i className="far fa-clock"></i> {event.time}
          </span>
        </div>
        <span>
          <i className="far fa-map-marker-alt"></i> {event.location}
        </span>
      </div>

      {isHovered && (
        <div className="flex gap-4 mt-4 animate-in">
          <button className="secondary flex-1">Learn More</button>
          <button className="flex-1">Register</button>
        </div>
      )}
    </div>
  );
};

export default EventCard;