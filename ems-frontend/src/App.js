// src/App.js

import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import EventDetailPage from './pages/EventDetailPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import ProfilePage from './pages/ProfilePage';
import AddProductPage from './pages/AddProductPage';
import VendorOrdersPage from './pages/VendorOrdersPage';
import EditProductPage from './pages/EditProductPage';
import './App.css';

function App() {
    return (
        <Router>
            <Navbar />
            <main className="container">
                <Routes>
                    {/* --- Public Routes --- */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/event/:id" element={<EventDetailPage />} />

                    {/* --- Protected User Routes --- */}
                    <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
                    <Route path="/orders" element={<PrivateRoute><OrderHistoryPage /></PrivateRoute>} />
                    <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />

                    {/* --- Protected Vendor Routes --- */}
                    <Route path="/vendor/products/new" element={<PrivateRoute><AddProductPage /></PrivateRoute>} />
                    <Route path="/vendor/orders" element={<PrivateRoute><VendorOrdersPage /></PrivateRoute>} />
                    <Route path="/vendor/products/edit/:id" element={<PrivateRoute><EditProductPage /></PrivateRoute>} />
                </Routes>
            </main>
        </Router>
    );
}

export default App;