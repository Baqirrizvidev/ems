import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../services/api';

// --- VENDOR DASHBOARD DUMMY DATA ---
const vendorVisualData = {
    stats: [
        { title: 'Total Revenue', value: '₹8,50,000', icon: 'fas fa-rupee-sign', color: 'icon-green' },
        { title: 'Orders This Month', value: '124', icon: 'fas fa-receipt', color: 'icon-blue' },
        { title: 'Active Products', value: '18', icon: 'fas fa-box-open', color: 'icon-orange' },
        { title: 'Pending Orders', value: '5', icon: 'fas fa-hourglass-half', color: 'icon-red' }
    ],
    salesData: [
        { day: 'Mon', sales: 12 }, { day: 'Tue', sales: 19 }, { day: 'Wed', sales: 8 },
        { day: 'Thu', sales: 22 }, { day: 'Fri', sales: 30 }, { day: 'Sat', sales: 45 },
        { day: 'Sun', sales: 35 }
    ],
    pendingOrders: [
        { id: 'ORD-201', customer: 'Rohan Sharma', item: 'VIP Concert Tickets (x2)' },
        { id: 'ORD-202', customer: 'Priya Mehta', item: 'LED Screen Rental' },
    ]
};

// --- USER DASHBOARD DUMMY DATA ---
const userData = {
    stats: { upcomingEvents: 3, pastOrders: 12, pendingRequests: 1 },
    recentOrders: [
        { id: 'ORD-101', item: 'VIP Pass - Music Fest', status: 'Confirmed' },
        { id: 'ORD-102', item: 'Catering Service', status: 'Delivered' },
        { id: 'ORD-103', item: 'Lighting Equipment Rental', status: 'Pending' }
    ]
};

const DashboardPage = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [vendorProducts, setVendorProducts] = useState([]);
    const location = useLocation();
    
    const backendUrl = 'http://localhost:5000';

    useEffect(() => {
        const fetchInitialData = async () => {
            setLoading(true);
            try {
                const profileRes = await api.get('/auth/profile');
                const currentUser = profileRes.data;
                setUser(currentUser);

                if (currentUser && currentUser.role === 'Vendor') {
                    const productsRes = await api.get('/products/vendor');
                    setVendorProducts(productsRes.data);
                }
            } catch (err) {
                console.error('Failed to fetch dashboard data', err);
            } finally {
                setLoading(false);
            }
        };

        const newProductAdded = sessionStorage.getItem('newProductAdded');
        if (newProductAdded) {
            sessionStorage.removeItem('newProductAdded');
            fetchInitialData();
        } else {
            fetchInitialData();
        }
    }, [location]);

    if (loading) { return <p className="loading-text">Loading dashboard...</p>; }
    if (!user) { return <p className="error-text">Could not load user profile. Please try logging in again.</p>; }
    
    const renderDashboardContent = () => {
        switch (user.role) {
            case 'Admin':
                return <div><h2>Admin Dashboard</h2><p>Here you can manage users, vendors, and events.</p></div>;
            case 'Vendor':
                return (
                    <>
                        <div className="vendor-header">
                            <h2>Your Command Center</h2>
                            <div className="vendor-actions">
                                <Link to="/vendor/products/new" className="btn btn-primary"><i className="fas fa-plus"></i> Add New Product</Link>
                                <Link to="/vendor/orders" className="btn btn-secondary"><i className="fas fa-receipt"></i> View All Orders</Link>
                            </div>
                        </div>
                        <div className="stats-grid">
                            {vendorVisualData.stats.map(stat => (
                                <div key={stat.title} className="stat-card">
                                    <i className={`${stat.icon} ${stat.color}`}></i>
                                    <h4>{stat.title}</h4>
                                    <p>{stat.value}</p>
                                </div>
                            ))}
                        </div>
                        <div className="dashboard-grid">
                            <div className="card">
                                <h3><i className="fas fa-chart-bar"></i> Weekly Sales</h3>
                                <div className="sales-chart-container">
                                    {vendorVisualData.salesData.map(day => (
                                        <div key={day.day} className="chart-bar-wrapper">
                                            <div className="chart-bar" style={{ height: `${day.sales * 4}px` }} title={`Sales: ${day.sales}`}></div>
                                            <span>{day.day}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="card">
                                <h3><i className="fas fa-bell"></i> Pending Orders</h3>
                                <ul className="simple-list">
                                    {vendorVisualData.pendingOrders.map(order => (
                                        <li key={order.id}>
                                            <span><strong>{order.customer}</strong> ordered {order.item}</span>
                                            <Link to={`/vendor/orders/${order.id}`} className="list-action">View</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="card full-width-card">
                            <h3><i className="fas fa-box-open"></i> Your Products</h3>
                            <table className="product-table">
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Product Name</th>
                                        <th>Status</th>
                                        <th>Price</th>
                                        <th>Inventory</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                // In src/pages/DashboardPage.js, inside the 'Vendor' return block:

                                // In src/pages/DashboardPage.js
<tbody>
    {vendorProducts.length > 0 ? (
        vendorProducts.map(product => {
            const imageUrl = `https://picsum.photos/seed/${product._id}/400/200`;

            return (
                <tr key={product._id}>
                    <td>
                        <img src={imageUrl} alt={product.name} className="product-table-image" />
                    </td>
                    <td>{product.name}</td>
                    <td><span className={`status-pill status-${product.status.toLowerCase()}`}>{product.status}</span></td>
                    <td>₹{product.price.toLocaleString()}</td>
                    <td>{product.stock} units</td>
                    <td>
                        <Link to={`/vendor/products/edit/${product._id}`} className="table-action edit"><i className="fas fa-pencil-alt"></i></Link>
                        <button className="table-action delete"><i className="fas fa-trash-alt"></i></button>
                    </td>
                </tr>
            );
        })
    ) : (
        <tr>
            <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>
                You haven't added any products yet. Click "Add New Product" to get started.
            </td>
        </tr>
    )}
</tbody>
                            </table>
                        </div>
                    </>
                );
            case 'User':
            default:
                return (
                    <>
                        <div className="dashboard-stats">
                            <div className="stat-card">
                                <i className="fas fa-calendar-alt icon-blue"></i>
                                <h4>Upcoming Events</h4>
                                <p>{userData.stats.upcomingEvents}</p>
                            </div>
                            <div className="stat-card">
                                <i className="fas fa-history icon-green"></i>
                                <h4>Past Orders</h4>
                                <p>{userData.stats.pastOrders}</p>
                            </div>
                            <div className="stat-card">
                                <i className="fas fa-question-circle icon-orange"></i>
                                <h4>Pending Requests</h4>
                                <p>{userData.stats.pendingRequests}</p>
                            </div>
                        </div>
                        <div className="dashboard-grid">
                            <div className="card">
                                <h3><i className="fas fa-receipt"></i> Recent Orders</h3>
                                <ul className="recent-orders-list">
                                    {userData.recentOrders.map(order => (
                                        <li key={order.id}>
                                            <span>{order.item}</span>
                                            <span className={`status-pill status-${order.status.toLowerCase()}`}>{order.status}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="card">
                                <h3><i className="fas fa-rocket"></i> Quick Actions</h3>
                                <div className="quick-actions">
                                    <Link to="/" className="btn btn-primary"><i className="fas fa-search"></i> Browse New Events</Link>
                                    <Link to="/orders" className="btn btn-secondary"><i className="fas fa-shopping-cart"></i> View Full Order History</Link>
                                    <Link to="/profile" className="btn btn-secondary"><i className="fas fa-user-edit"></i> Edit Your Profile</Link>
                                </div>
                            </div>
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h1>Welcome, {user.name}!</h1>
                    <p>Here's a summary of your account activity.</p>
                </div>
                <div className="user-avatar">
                    {user.name.charAt(0)}
                </div>
            </div>
            {renderDashboardContent()}
        </div>
    );
};

export default DashboardPage;