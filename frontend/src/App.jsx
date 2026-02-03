import { useState, useEffect } from "react";

function App(){

const [page,setPage]=useState("login");
const [role,setRole]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [token,setToken]=useState("");

const [products,setProducts]=useState([]);
const [cart,setCart]=useState([]);
const [search,setSearch]=useState("");
const [category,setCategory]=useState("All");

const [newName,setNewName]=useState("");
const [newPrice,setNewPrice]=useState("");
const [newCategory,setNewCategory]=useState("");
const [newImage,setNewImage]=useState("");
const [newDesc,setNewDesc]=useState("");

useEffect(()=>{
 fetch("http://localhost:5000/products")
 .then(res=>res.json())
 .then(data=>setProducts(data));
},[]);

// ================= AUTH =================

const registerUser=()=>{
 fetch("http://localhost:5000/register-secure",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({email,password,role})
 }).then(()=>alert("Registered successfully"));
};

const loginUser=()=>{
 fetch("http://localhost:5000/login-secure",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({email,password})
 })
 .then(res=>res.json())
 .then(data=>{
  setToken(data.token);
  setRole(data.role);
  setPage(data.role==="admin"?"admin":"shop");
 });
};

// ================= ADMIN =================

const addProduct=()=>{
 fetch("http://localhost:5000/products",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({
   name:newName,
   price:newPrice,
   category:newCategory,
   image:newImage,
   desc:newDesc
  })
 }).then(()=>window.location.reload());
};

const deleteProduct=id=>{
 fetch(`http://localhost:5000/products/${id}`,{
  method:"DELETE",
  headers:{authorization:token}
 }).then(()=>window.location.reload());
};

const editProduct=id=>{
 fetch(`http://localhost:5000/products/${id}`,{
  method:"PUT",
  headers:{
   "Content-Type":"application/json",
   authorization:token
  },
  body:JSON.stringify({price:prompt("Enter new price")})
 }).then(()=>window.location.reload());
};

// ================= CART =================

const addToCart=p=>{
 const f=cart.find(i=>i._id===p._id);
 if(f) setCart(cart.map(i=>i._id===p._id?{...i,qty:i.qty+1}:i));
 else setCart([...cart,{...p,qty:1}]);
};

const total=cart.reduce((s,i)=>s+i.price*i.qty,0);

// ================= ORDER =================

const checkout=()=>{
 fetch("http://localhost:5000/orders",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({items:cart,total})
 });
 alert("Order placed successfully");
 setCart([]);
};

// ================= STYLES =================

const card={
 background:"white",
 padding:"15px",
 borderRadius:"12px",
 boxShadow:"0 4px 10px rgba(0,0,0,.15)"
};

const btn={
 background:"#2874f0",
 color:"white",
 border:"none",
 padding:"8px 14px",
 borderRadius:"6px",
 cursor:"pointer"
};

const input={
 width:"100%",
 padding:"10px",
 margin:"6px 0",
 border:"1px solid #ccc",
 borderRadius:"6px"
};

// ================= LOGIN =================

if(page==="login"){
return(
<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
background:"#f1f3f6"
}}>

<div style={{...card,width:"320px",boxSizing:"border-box"}}>

<h2 style={{textAlign:"center",color:"#2874f0"}}>ShopKart</h2>

<input style={input} placeholder="Email"
 onChange={e=>setEmail(e.target.value)}/>

<input style={input} type="password"
 placeholder="Password"
 onChange={e=>setPassword(e.target.value)}/>

<select style={input} onChange={e=>setRole(e.target.value)}>
<option value="customer">Customer</option>
<option value="admin">Admin</option>
</select>

<button style={{...btn,width:"100%",marginTop:"6px"}} onClick={registerUser}>
Register
</button>

<button style={{...btn,width:"100%",marginTop:"10px"}} onClick={loginUser}>
Login
</button>

</div>
</div>
);
}

// ================= ADMIN =================

if(page==="admin"){
return(
<div style={{padding:"20px"}}>

<h2>Admin Panel</h2>

<input style={input} placeholder="Name" onChange={e=>setNewName(e.target.value)}/>
<input style={input} placeholder="Price" onChange={e=>setNewPrice(e.target.value)}/>
<input style={input} placeholder="Category" onChange={e=>setNewCategory(e.target.value)}/>
<input style={input} placeholder="Image URL" onChange={e=>setNewImage(e.target.value)}/>
<input style={input} placeholder="Description" onChange={e=>setNewDesc(e.target.value)}/>

<button style={btn} onClick={addProduct}>Add Product</button>

{products.map(p=>(
<div key={p._id} style={{...card,margin:"10px 0",display:"flex",justifyContent:"space-between"}}>

<span>{p.name} ₹{p.price}</span>

<div>
<button style={btn} onClick={()=>editProduct(p._id)}>Edit</button>
<button style={{...btn,background:"red",marginLeft:"5px"}} onClick={()=>deleteProduct(p._id)}>Delete</button>
</div>

</div>
))}

<button style={{...btn,marginTop:"20px"}} onClick={()=>setPage("login")}>Logout</button>

</div>
);
}

// ================= SHOP =================

const filtered = products.filter(p=>
 (category==="All"||p.category===category) &&
 p.name.toLowerCase().includes(search.toLowerCase())
);

return(
<div style={{background:"#f1f3f6",minHeight:"100vh"}}>

{/* NAVBAR */}

<div style={{
background:"#2874f0",
color:"white",
padding:"15px",
display:"flex",
justifyContent:"space-between",
flexWrap:"wrap",
alignItems:"center"
}}>

<h2>ShopKart</h2>

<input style={{padding:"8px",borderRadius:"6px",border:"none"}}
 placeholder="Search..."
 onChange={e=>setSearch(e.target.value)}/>

<div>
Cart {cart.length}
<button style={{...btn,marginLeft:"10px"}}
 onClick={()=>{setPage("login");setCart([]);}}>
Logout
</button>
</div>

</div>

{/* CATEGORIES */}

<div style={{textAlign:"center",margin:"10px"}}>

{["All","Stationery","Electronics","Snacks","Mens Wear","Footwear"].map(c=>(
<button key={c}
 style={{...btn,background:"white",color:"black",margin:"5px"}}
 onClick={()=>setCategory(c)}>
{c}
</button>
))}

</div>

{/* PRODUCTS */}

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",
gap:"15px",
padding:"15px"
}}>

{filtered.map(p=>(
<div key={p._id}
 style={{...card,textAlign:"center"}}
 onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"}
 onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>

<img src={p.image}
 style={{
 width:"100%",
 height:"70px",
 objectFit:"contain",
 transition:"0.3s"
 }}/>

<h4>{p.name}</h4>
<p>₹{p.price}</p>

<button style={btn} onClick={()=>addToCart(p)}>Add to Cart</button>

</div>
))}

</div>

{/* CART */}

<div style={{...card,margin:"15px"}}>

<h3>Cart</h3>

{cart.map(i=>(
<div key={i._id}>{i.name} x {i.qty}</div>
))}

<h4>Total ₹{total}</h4>

<button style={btn} onClick={checkout}>Place Order</button>

</div>

</div>
);
}

export default App;
