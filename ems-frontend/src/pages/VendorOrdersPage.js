// src/pages/VendorOrdersPage.js

import React, { useState, useEffect } from 'react';
import './VendorOrdersPage.css';

const dummyOrders = [
    { id: 'ORD-201', customer: 'Rohan Sharma', product: 'VIP Concert Tickets', qty: 2, price: 5000, status: 'Pending', date: '2025-10-09' },
    { id: 'ORD-202', customer: 'Priya Mehta', product: 'LED Screen Rental', qty: 1, price: 5000, status: 'Confirmed', date: '2025-10-09' },
    { id: 'ORD-203', customer: 'Anjali Desai', product: 'Gourmet Catering', qty: 1, price: 15000, status: 'Pending', date: '2025-10-08' },
    { id: 'ORD-204', customer: 'Vikram Singh', product: 'Event Photography', qty: 1, price: 8000, status: 'Completed', date: '2025-10-07' },
    { id: 'ORD-205', customer: 'Sneha Patil', product: 'VIP Concert Tickets', qty: 4, price: 10000, status: 'Confirmed', date: '2025-10-06' },
    { id: 'ORD-206', customer: 'Amit Kumar', product: 'LED Screen Rental', qty: 2, price: 10000, status: 'Cancelled', date: '2025-10-05' },
];

const VendorOrdersPage = () => {
    const [orders, setOrders] = useState(dummyOrders);
    const [filteredOrders, setFilteredOrders] = useState(dummyOrders);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    useEffect(() => {
        let result = orders;

        // Filter by status
        if (statusFilter !== 'All') {
            result = result.filter(order => order.status === statusFilter);
        }

        // Filter by search term
        if (searchTerm) {
            result = result.filter(order =>
                order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.id.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredOrders(result);
    }, [searchTerm, statusFilter, orders]);

    const handleStatusUpdate = (orderId, newStatus) => {
        // --- API Call Simulation ---
        console.log(`Updating order ${orderId} to status: ${newStatus}`);
        setOrders(orders.map(order => order.id === orderId ? { ...order, status: newStatus } : order));
        alert(`Order ${orderId} status updated to ${newStatus}`);
        // TODO: Replace with a real API call.
    };
    
    const totalSales = orders.reduce((acc, order) => order.status !== 'Cancelled' ? acc + order.price : acc, 0);

    return (
        <div className="orders-page-container">
            <div className="orders-header">
                <h1>Your Orders</h1>
                <div className="stats-grid" style={{marginBottom: 0}}>
                    <div className="stat-card"><h4>Total Sales</h4><p>₹{totalSales.toLocaleString()}</p></div>
                    <div className="stat-card"><h4>Pending</h4><p>{orders.filter(o => o.status === 'Pending').length}</p></div>
                    <div className="stat-card"><h4>Completed</h4><p>{orders.filter(o => o.status === 'Completed').length}</p></div>
                </div>
            </div>

            <div className="filters-bar">
                <input
                    type="text"
                    placeholder="Search by Order ID, Customer, or Product..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
            </div>

            <div className="orders-table-container">
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map(order => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.customer}</td>
                                <td>{order.product} ({order.qty})</td>
                                <td>₹{order.price.toLocaleString()}</td>
                                <td><span className={`status-pill status-${order.status.toLowerCase()}`}>{order.status}</span></td>
                                <td>{order.date}</td>
                                <td>
                                    {order.status === 'Pending' && (
                                         <button onClick={() => handleStatusUpdate(order.id, 'Confirmed')} className="btn btn-primary">Confirm</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VendorOrdersPage;