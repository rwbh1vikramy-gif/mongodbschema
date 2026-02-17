let mongoose= require("mongoose");


let userschema= new mongoose.Schema({
name:{type:String, required:true},
email:{type:String, required:true},
cart:[String]
})

// every object has personal uniqid in mongodb