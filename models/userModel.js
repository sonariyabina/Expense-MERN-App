const { Timestamp } = require('bson');
const mongoose = require('mongoose');

//schema
const userSchema = mongoose.Schema({
    name:{
        type : String,
        required:[true, 'name is required']
    },
    email:{
        type : String,
        required:[true, 'email is required and should be unique'],
        unique:true
    },
    password:{
        type : String,
        required:[true, 'password is required '],
    }
    
   
},{ timestamps: true });

const userModel = mongoose.model("users", userSchema);
module.exports = userModel