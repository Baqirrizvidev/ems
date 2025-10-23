import React from 'react';
import { useParams } from 'react-router-dom';

const EditProductPage = () => {
    const { id } = useParams();
    return (
        <div>
            <h1>Edit Product</h1>
            <p>This page will show a form to edit the details for product ID: <strong>{id}</strong>.</p>
        </div>
    );
};

export default EditProductPage;