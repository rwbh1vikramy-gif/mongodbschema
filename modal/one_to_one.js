let mongoose= require("mongoose")

// one to one
let Userschema= new  mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true},
    number:{type:Number},
    Profile_url:{type:String, default:"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"},
    // cart:[String]
    cart:[ {productid:{type:String},image:{type:String}, qty:{type:Number} }   ]
})





let User= mongoose.model("User", Userschema);




module.exports=User