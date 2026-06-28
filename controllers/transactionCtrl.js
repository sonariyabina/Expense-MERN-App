const transactionModel = require('../models/transactionModel');
const TransactionModel = require('../models/transactionModel');
const moment = require('moment');

const getAllTransaction = async (req, res) => {
try {
    const {frequency,selectedDate, type} = req.body;
    const transactions = await TransactionModel.find({
       ...(frequency !== 'custom' ? {
         date:{
            $gt : moment().subtract(Number(frequency), 'd').toDate(),
        },
       } : {
        date:{
            $gte: selectedDate[0],
            $lte : selectedDate[1]
        }
       }),
        userid:req.body.userid,
        ...(type !== 'all' && {type}),
    }); 
    console.log("REQ BODY:", req.body);
console.log("Transactions:", transactions);
console.log("User ID:", req.body.userid);

res.status(200).json(transactions);
}catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({
        success: false,
        message: error.message
    });
}
};

const deleteTransaction = async (req, res) => {
    try{
        await transactionModel.findOneAndDelete({_id:req.body.transactionId})
        res.status(200).send('Transaction Deleted')
    }catch ( error ){
        console.log(error);
        res.status(500).json(error)
    }
}

const editTransaction = async (req, res) => {
    try{
        await transactionModel.findOneAndUpdate({_id:req.body.transactionId}, 
            req.body.payload );
            res.status(200).send("Edit Successfully");
    }catch (error){
        console.log(error)
        res.status(500)

    }
};

const addTransaction = async (req, res) =>{
 try {
    console.log("BODY:", req.body);

    const newTransaction = new TransactionModel(req.body);
    await newTransaction.save();

    res.status(201).send("Transaction added successfully");
 } catch (error) {
    console.log("ADD ERROR:", error);
    res.status(500).json(error);
 }
};
module.exports = { getAllTransaction, addTransaction, editTransaction, deleteTransaction }