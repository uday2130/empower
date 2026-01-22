const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Module = require('./models/Module.js');
const connectDB = require('./config/db.js');

dotenv.config();
connectDB();

const checkData = async () => {
    try {
        const modules = await Module.find({});
        console.log(`\nFound ${modules.length} modules in the database:`);
        modules.forEach(m => {
            console.log(`- [${m.level}] ${m.title} (${m.lessons.length} lessons)`);
        });
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

checkData();
