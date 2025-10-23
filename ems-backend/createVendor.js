// createVendor.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for script...');
    } catch (error) {
        console.error(`DB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

const createVendor = async () => {
    await connectDB();
    try {
        const vendorEmail = 'vendor@example.com';
        const vendorExists = await User.findOne({ email: vendorEmail });

        if (vendorExists) {
            console.log('Vendor user already exists.');
            mongoose.connection.close();
            return;
        }

        await User.create({
            name: 'Default Vendor',
            email: vendorEmail,
            password: '123456', // The password will be automatically hashed
            role: 'Vendor'
        });

        console.log('✅ SUCCESS: Vendor user created successfully!');
        mongoose.connection.close();
    } catch (error) {
        console.error(`Error creating vendor: ${error}`);
        process.exit(1);
    }
};

createVendor();