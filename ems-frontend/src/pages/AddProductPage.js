import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './AddProductPage.css';

const AddProductPage = () => {
    const [formData, setFormData] = useState({
        productName: '',
        description: '',
        category: 'Service',
        price: '',
        stock: '',
        eventLink: '',
        status: 'Active'
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleStatusToggle = () => {
        setFormData(prev => ({
            ...prev,
            status: prev.status === 'Active' ? 'Inactive' : 'Active'
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Validation
        if (!formData.productName || !formData.price || !formData.stock) {
            setError('Product Name, Price, and Stock are required fields.');
            return;
        }
        setError('');

        const finalProductData = new FormData();
        finalProductData.append('productDetails', JSON.stringify(formData));
        if (imageFile) {
            finalProductData.append('productImage', imageFile);
        }
        
        try {
            await api.post('/products', finalProductData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Product added successfully!');
            
            navigate('/dashboard'); // Redirect to dashboard on success
        } catch (err) {
            console.error('Failed to add product', err);
            setError('Failed to add product. Please try again.');
        }
    };

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <h1>Add New Product</h1>
            {error && <p className="error-text">{error}</p>}
            <div className="form-grid">
                <div className="form-column-main">
                    <div className="form-group">
                        <label htmlFor="productName">Product Name</label>
                        <input type="text" id="productName" name="productName" value={formData.productName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea id="description" name="description" rows="5" value={formData.description} onChange={handleChange}></textarea>
                    </div>
                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select id="category" name="category" value={formData.category} onChange={handleChange}>
                            <option value="Service">Service (e.g., Catering, Photography)</option>
                            <option value="Ticket">Ticket (e.g., Concert, Conference)</option>
                            <option value="Rental">Rental (e.g., Equipment, Venue)</option>
                            <option value="Merchandise">Merchandise</option>
                        </select>
                    </div>
                </div>

                <div className="form-column-sidebar">
                    <div className="form-group">
                        <label htmlFor="image">Product Image</label>
                        <div className="image-preview-box">
                            {imagePreview ? <img src={imagePreview} alt="Product Preview" /> : <p>Image Preview</p>}
                            <input type="file" id="image" onChange={handleImageChange} accept="image/*" />
                        </div>
                    </div>
                     <div className="form-group status-toggle">
                        <div className="toggle-switch">
                            <span>Status: <strong>{formData.status}</strong></span>
                            <label className="switch">
                                <input type="checkbox" checked={formData.status === 'Active'} onChange={handleStatusToggle} />
                                <span className="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="form-group">
                <label htmlFor="price">Price (₹)</label>
                <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} min="0" required />
            </div>
             <div className="form-group">
                <label htmlFor="stock">Stock / Quantity Available</label>
                <input type="number" id="stock" name="stock" value={formData.stock} onChange={handleChange} min="0" required />
            </div>
            <div className="form-group">
                <label htmlFor="eventLink">Link to Event (Optional)</label>
                <input type="text" id="eventLink" name="eventLink" placeholder="Enter Event ID" value={formData.eventLink} onChange={handleChange} />
            </div>

            <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Product</button>
            </div>
        </form>
    );
};

export default AddProductPage;