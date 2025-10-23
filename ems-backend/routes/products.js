// routes/products.js

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { 
    getAllProducts, 
    createProduct, 
    getVendorProducts, 
    getProductById 
} = require('../controllers/productController');
const authMiddleware = require('../middleware/auth');

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
});
const upload = multer({ storage: storage });

router.get('/', getAllProducts);
router.get('/vendor', authMiddleware, getVendorProducts);
router.get('/:id', getProductById);
router.post('/', authMiddleware, upload.single('productImage'), createProduct);

module.exports = router;