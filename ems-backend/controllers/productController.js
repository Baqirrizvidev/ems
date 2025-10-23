// controllers/productController.js

const Product = require('../models/Product');
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('vendor', 'name');
        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }
        res.json(product);
    } catch (err) {
        console.error(err.message);
        // If the ID is not a valid format, it might throw an error
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Product not found' });
        }
        res.status(500).send('Server Error');
    }
};

// THIS FUNCTION WAS MISSING
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate('vendor', 'name');
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// New function to get products for the logged-in vendor
exports.getVendorProducts = async (req, res) => {
    try {
        const products = await Product.find({ vendor: req.user.id });
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.createProduct = async (req, res) => {
    if (req.user.role !== 'Vendor' && req.user.role !== 'Admin') {
        return res.status(403).json({ msg: 'Access denied.' });
    }

    const productDetails = JSON.parse(req.body.productDetails);
    const { productName, description, category, price, stock, status } = productDetails;

    try {
        const newProduct = new Product({
            name: productName,
            description,
            category,
            price,
            stock,
            status,
            vendor: req.user.id,
            imageUrl: req.file ? `/uploads/${req.file.filename}` : ''
        });

        const product = await newProduct.save();
        res.status(201).json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};