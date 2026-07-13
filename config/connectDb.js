const mongoose = require('mongoose');
const colors = require('colors');

const connectDb = async () => {
    try {
        console.log("VALUE:", process.env.MONGO_URI);

        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB connected successfully'.bgCyan.white);
    } catch (error) {
        console.error(error);
    }
};

module.exports = connectDb;