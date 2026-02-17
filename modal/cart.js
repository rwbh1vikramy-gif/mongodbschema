let mongoose= require("mongoose");

let cartschema= new mongoose.Schema({
userId:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
productID:{type:mongoose.Schema.Types.ObjectId, ref:"Product", required:true}
},

{timestamps:true}

)

let Cart= mongoose.model("Cart", cartschema);


module.exports=Cart