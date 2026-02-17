let mongoose= require("mongoose");

let productschema= new mongoose.Schema({
    productname:{type:String},
    rating:{count:{type:Number}, rate:{type:Number}}
})

let Product= mongoose.model("Product", productschema);

module.exports= Product;