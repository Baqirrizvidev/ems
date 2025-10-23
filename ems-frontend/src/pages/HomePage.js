// src/pages/HomePage.js

import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import api from '../services/api';

const HomePage = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                // Fetch the REAL event list from the backend
                const res = await api.get('/products'); 
                setEvents(res.data);
            } catch (err) {
                console.error("Failed to fetch events", err);
            } finally {
                setLoading(false);
            }
        };
        
        fetchEvents();
    }, []);

    return (
        <div className="homepage-container">
            {/* Hero Section */}
            <header className="hero-section">
                <div className="hero-content">
                    <h1>Discover Unforgettable Experiences</h1>
                    <p>From corporate conferences to vibrant festivals, find and manage your next great event with ease.</p>
                    <a href="#events-section" className="btn btn-primary btn-large">Browse All Events</a>
                </div>
            </header>

            {/* Search and Filter Section */}
            <section className="search-section">
                <div className="search-bar">
                    <input type="text" placeholder="Search for events..." />
                    <select>
                        <option value="">All Categories</option>
                        <option value="Conference">Conference</option>
                        <option value="Festival">Festival</option>
                        <option value="Concert">Concert</option>
                    </select>
                    <button className="btn btn-primary"><i className="fas fa-search"></i></button>
                </div>
            </section>

            {/* Events Grid Section */}
            <main id="events-section" className="events-grid-section">
                <h2>Upcoming Events & Services</h2>
                {loading ? (
                    <p>Loading events...</p>
                ) : (
                    <div className="events-grid">
                        {events.length > 0 ? (
                            events.map(event => <EventCard key={event._id} event={event} />)
                        ) : (
                            <p>No events have been added yet. Please log in as a vendor to add an event.</p>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default HomePage;