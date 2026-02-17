let dotenv=require("dotenv")
dotenv.config()
let express= require("express");
const ConnectDb = require("./mongodconfig");
const User = require("./modal/one_to_one");
const Product = require("./modal/productschema");
const Cart = require("./modal/cart");

let App=express();
let Port=5000;
App.use(express.json());


console.log(process.env.MONGO_URI)

App.get("/test",(req,res)=>{
res.json({message:"testing routinmg running successfully"})
})

App.post("/login",async (req,res)=>{
    
try{
    

let newuser= new User({...req.body})
console.log(newuser)
await newuser.save()
res.json({message:"login successfully", data:req.body})
}catch(e){
res.json({success:false, message:e.message})
}
})


App.post("/add-to-cart/:id",async (req,res)=>{
    let id= req.params.id
    console.log("cart data from frontend",req.body)
try{
 let user= await User.findById(id)
 user.cart=[...req.body.product]
 await user.save()
 res.json({user})   
}catch(e){
res.json({success:false, message:e.message})
}
})



App.post("/create-product",async (req,res)=>{
   
  try{
      let newproduct=   new Product({...req.body})
await newproduct.save()
res.json({success:true, message:"product created successfully"})
  }catch(e){
res.json({success:false, message:e.message})
  }
})

App.post("/create-cart/:prId", async (req,res)=>{
let productid= req.params.prId
let newcart= await new Cart({
...req.body, productID:productid
})

await newcart.save()

res.json({success:true, message:" cart created successfully"})
})



App.listen(Port, ()=>{
    ConnectDb()
    console.log("server is running at port 5000")
})






