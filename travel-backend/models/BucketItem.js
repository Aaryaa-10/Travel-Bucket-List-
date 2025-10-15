const mongoose = require('mongoose');
const BucketItemSchema =  new mongoose.Schema({
    countryName: String,
    countryCode: String,
    image: String,
    visited: {type:Boolean, default: false},
    favorite : {type: Boolean, default: false}
});
module.exports = mongoose.model("BucketItem", BucketItemSchema);