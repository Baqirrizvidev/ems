import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
    // This new URL generates a unique image for each event name
    const imageUrl = `https://picsum.photos/seed/${event._id}/400/200`;

    return (
        <div className="event-card">
            <img src={imageUrl} alt={event.name} className="event-card-image" />
            <div className="event-card-content">
                <div className="event-card-date">{event.date || 'Date TBD'}</div>
                <h3 className="event-card-title">{event.name}</h3>
                <p className="event-card-location">
                    <i className="fas fa-map-marker-alt"></i> {event.location || 'Location TBD'}
                </p>
                <p className="event-card-description">{event.description}</p>
                <Link to={`/event/${event._id}`} className="btn btn-primary event-card-button">
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default EventCard;
