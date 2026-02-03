const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

// ================= MONGODB =================

const mongoURI = "mongodb://bhagyahavinal_db_user:BhagyaGangadharHavinal@ac-uf3pd5y-shard-00-00.0bf2nmh.mongodb.net:27017,ac-uf3pd5y-shard-00-01.0bf2nmh.mongodb.net:27017,ac-uf3pd5y-shard-00-02.0bf2nmh.mongodb.net:27017/?replicaSet=atlas-e1sxrl-shard-0&ssl=true&authSource=admin";

mongoose.connect(mongoURI)
.then(()=>console.log("MongoDB Connected ✅"))
.catch(err=>console.log(err));

const SECRET="mysecretkey";

// ================= MODELS =================

const User = mongoose.model("User",new mongoose.Schema({
  role:{type:String,default:"customer"},
  email:String,
  password:String
}));

const Product = mongoose.model("Product",new mongoose.Schema({
  name:String,
  price:Number,
  category:String,
  image:String,
  desc:String
}));

const Order = mongoose.model("Order",new mongoose.Schema({
  items:Array,
  total:Number,
  userId:String,
  date:{type:Date,default:Date.now}
}));

// ================= JWT =================

const verifyToken=(req,res,next)=>{
 const token=req.headers["authorization"];
 if(!token) return res.status(401).send("No token");

 jwt.verify(token,SECRET,(err,decoded)=>{
  if(err) return res.status(403).send("Invalid token");
  req.user=decoded;
  next();
 });
};

// ================= AUTH =================

app.post("/register-secure",async(req,res)=>{
 const hashed=await bcrypt.hash(req.body.password,10);
 await User.create({
  email:req.body.email,
  password:hashed,
  role:req.body.role || "customer"
 });
 res.send("Registered ✅");
});

app.post("/login-secure",async(req,res)=>{
 const user=await User.findOne({email:req.body.email});
 if(!user) return res.status(400).send("User not found");

 const match=await bcrypt.compare(req.body.password,user.password);
 if(!match) return res.status(400).send("Wrong password");

 const token=jwt.sign({id:user._id,role:user.role},SECRET);

 res.json({token,role:user.role});
});

// ================= PRODUCTS =================

app.post("/products",async(req,res)=>{
 const p=await Product.create(req.body);
 res.json(p);
});

app.get("/products",async(req,res)=>{
 const products=await Product.find();
 res.json(products);
});

app.put("/products/:id",verifyToken,async(req,res)=>{
 await Product.findByIdAndUpdate(req.params.id,req.body);
 res.send("Updated ✅");
});

app.delete("/products/:id",verifyToken,async(req,res)=>{
 await Product.findByIdAndDelete(req.params.id);
 res.send("Deleted ✅");
});

// ================= ORDERS =================

app.post("/orders",async(req,res)=>{
 await Order.create(req.body);
 res.send("Order saved ✅");
});

app.get("/orders",async(req,res)=>{
 const orders=await Order.find();
 res.json(orders);
});

// ================= SERVER =================

app.listen(5000,()=>console.log("Server running on 5000 🚀"));
