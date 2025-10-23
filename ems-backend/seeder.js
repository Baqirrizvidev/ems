// seeder.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const events = require('./data/events');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeder...');
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        await connectDB();

        // 1. Find or Create a Vendor User
        let vendorUser = await User.findOne({ role: 'Vendor' });

        if (!vendorUser) {
            console.log('No vendor found. Creating a default vendor...');
            vendorUser = await User.create({
                name: 'Default Vendor',
                email: 'vendor@example.com',
                password: '123456',
                role: 'Vendor'
            });
            console.log('Default vendor created.');
        } else {
            console.log('Vendor user found.');
        }
        
        // 2. Clear existing products and import new ones
        await Product.deleteMany();

        const sampleProducts = events.map(event => {
            return { ...event, vendor: vendorUser._id };
        });

        await Product.insertMany(sampleProducts);

        console.log('✅ SUCCESS: Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error during data import: ${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    // ... (The destroyData function remains the same)
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}