const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const colors = require('colors');
const path = require('path')
const connectDb = require('./config/connectDb');

//config dotenv file
dotenv.config();

//connect to database
connectDb();

//rest object
const app = express();

//middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

//routes
//user routes
app.use('/api/v1/user', require('./routes/userRoute'));
//transaction routes
app.use('/api/v1/transactions', require('./routes/transactionRoutes'));

//static files
app.use(express.static(path.join(__dirname, './client/build')));
app.get('*', function(req,res){
  res.sendFile(path.join(__dirname, './client/build/index.html'));
});

//port
const PORT = process.env.PORT || 8080;

//listen server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`.bgGreen.white);
});

process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION:', err);
});

process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION:', err);
});