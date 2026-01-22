const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const User = require('./models/User.js');
const connectDB = require('./config/db.js');

dotenv.config();
connectDB();

const createAdmin = async () => {
    try {
        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: 'admin@empower.com' });

        if (existingAdmin) {
            console.log('Admin user already exists!'.yellow);
            console.log('Email: admin@empower.com'.cyan);
            console.log('You can update the password if needed.'.cyan);
            process.exit();
        }

        // Create admin user
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@empower.com',
            password: 'admin123', // Will be hashed automatically by the User model
            role: 'admin',
            nativeLanguage: 'English'
        });

        console.log('✓ Admin user created successfully!'.green.inverse);
        console.log('\nAdmin Credentials:'.cyan.bold);
        console.log('Email:    admin@empower.com'.cyan);
        console.log('Password: admin123'.cyan);
        console.log('\n⚠️  Please change the password after first login!'.yellow);

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`.red.inverse);
        process.exit(1);
    }
};

createAdmin();
