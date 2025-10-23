// src/pages/EventDetailPage.js

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './EventDetailPage.css';

const EventDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    const backendUrl = 'http://localhost:5000';

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setEvent(res.data);
            } catch (err) {
                console.error("Failed to fetch event", err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleRegister = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in as a User to register for an event.');
            navigate('/login');
            return;
        }

        const orderDetails = {
            eventId: event._id,
            ticketType: 'Standard', // Assumes a standard ticket for simplicity
            totalPrice: event.price
        };

        try {
            await api.post('/orders', orderDetails);
            alert(`Successfully registered for ${event.name}!`);
            navigate('/orders');
        } catch (err) {
            console.error('Registration failed', err);
            alert('Registration failed. Please try again.');
        }
    };

    if (loading) {
        return <p className="loading-text">Loading event details...</p>;
    }

    if (!event) {
        return (
            <div className="event-detail-content" style={{textAlign: 'center', padding: '3rem'}}>
                <h2>Event Not Found</h2>
                <p>Sorry, we couldn't find the event you're looking for.</p>
                <Link to="/" className="btn btn-primary">Back to All Events</Link>
            </div>
        );
    }

    return (
        <div className="event-detail-page">
            <img src={`https://picsum.photos/seed/${event._id}/1200/400`} alt={event.name} className="event-detail-image" />
           
            <div className="event-detail-content">
                <span className="event-type-pill">{event.category}</span>
                <h1>{event.name}</h1>

                <div className="event-meta">
                    <span><i className="fas fa-calendar-alt"></i> Date To Be Announced</span>
                    <span><i className="fas fa-user-tie"></i> {event.vendor.name}</span>
                </div>

                <div className="event-grid">
                    <div className="event-description-section">
                        <h3>About this Event</h3>
                        <p>{event.description}</p>
                    </div>
                    <div className="event-sidebar">
                        <div className="card">
                            <h3>Tickets</h3>
                            <ul className="ticket-list">
                                <li>
                                    <span>Standard Ticket</span>
                                    <span className="ticket-price">₹{event.price.toLocaleString()}</span>
                                </li>
                            </ul>
                            <button onClick={handleRegister} className="btn btn-primary btn-large">Register Now</button>
                        </div>
                        <div className="card">
                            <h3>Event Details</h3>
                            <ul className="details-list">
                                <li><strong>Status:</strong> {event.status}</li>
                                <li><strong>Available:</strong> {event.stock} tickets left</li>
                                <li><strong>Organizer:</strong> {event.vendor.name}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailPage;