const mongoose = require('mongoose');
const carSchema = new mongoose.Schema({
    name : {
        type : String,
        required: true 
    },
    model : {
        type : String,
        required: true
    },
    year : {
        type : Number,
        required: true
    },
    price : {
        type : Number,
        required: true
    },
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required: true
    }
});
const car = mongoose.model('Car',carSchema);
module.exports = car;