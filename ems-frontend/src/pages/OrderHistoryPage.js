// src/pages/OrderHistoryPage.js

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './OrderHistoryPage.css'; // We'll create this file next

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const backendUrl = 'http://localhost:5000';

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders/my-orders');
                setOrders(res.data);
            } catch (err) {
                console.error("Failed to fetch orders", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) {
        return <p className="loading-text">Loading your order history...</p>;
    }

    return (
        <div className="order-history-container">
            <h1>Your Order History</h1>
            {orders.length === 0 ? (
                <div className="card empty-orders">
                    <p>You haven't registered for any events yet.</p>
                    <Link to="/" className="btn btn-primary">Browse Events</Link>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order._id} className="order-card">
                            <img src={`${backendUrl}${order.event.imageUrl}`} alt={order.event.name} className="order-card-image" />
                            <div className="order-card-details">
                                <h2>{order.event.name}</h2>
                                <p><strong>Order Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
                                <p><strong>Ticket:</strong> {order.ticketType}</p>
                                <p><strong>Price:</strong> ₹{order.totalPrice.toLocaleString()}</p>
                                <span className={`status-pill status-${order.status.toLowerCase()}`}>{order.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistoryPage;