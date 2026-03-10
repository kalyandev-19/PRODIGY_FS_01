const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB Atlas successfully.');

        const users = await User.find({});
        console.log(`\nFound ${users.length} users in the database.\n`);

        if (users.length > 0) {
            console.log('--- User List ---');
            users.forEach((user, index) => {
                console.log(`${index + 1}. Name: ${user.name}, Email: ${user.email}, Role: ${user.role}`);
            });
            console.log('-----------------');
        } else {
            console.log('The database is currently empty. No users registered yet.');
        }

        process.exit(0);
    } catch (err) {
        console.error('Database connection or query failed:', err.message);
        process.exit(1);
    }
}

checkDB();
