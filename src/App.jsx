import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProductDetails from "./components/ProductDetails";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import { products } from "./data/products";

function readStorage(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}

export default function App() {
  const [cart,setCart] = useState(()=>readStorage("shopease-cart",[]));
  const [wishlist,setWishlist] = useState(()=>readStorage("shopease-wishlist",[]));
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("All");
  const [page,setPage] = useState("home");
  const [selected,setSelected] = useState(null);
  const [toast,setToast] = useState("");
  const [order,setOrder] = useState(null);

  useEffect(()=>localStorage.setItem("shopease-cart",JSON.stringify(cart)),[cart]);
  useEffect(()=>localStorage.setItem("shopease-wishlist",JSON.stringify(wishlist)),[wishlist]);
  useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(""),2200);return()=>clearTimeout(timer)},[toast]);

  const cartCount = useMemo(()=>cart.reduce((sum,item)=>sum+item.qty,0),[cart]);
  function notify(message){setToast(message);}
  function addToCart(product){setCart(current=>{const found=current.find(item=>item.id===product.id);return found?current.map(item=>item.id===product.id?{...item,qty:item.qty+1}:item):[...current,{...product,qty:1}]});notify(`${product.name} added to cart`);}
  function changeQty(id,delta){setCart(current=>current.map(item=>item.id===id?{...item,qty:item.qty+delta}:item).filter(item=>item.qty>0));}
  function removeItem(id){setCart(current=>current.filter(item=>item.id!==id));notify("Item removed from cart");}
  function toggleWish(id){setWishlist(current=>current.includes(id)?current.filter(x=>x!==id):[...current,id]);}
  function openProduct(product){setSelected(product);setPage("details");}
  function placeOrder(details){setOrder(details);setCart([]);setPage("success");}

  return <div className="min-h-screen bg-[#f5f5f7]">
    <Header query={query} setQuery={setQuery} category={category} setCategory={setCategory} cartCount={cartCount} wishlistCount={wishlist.length} goTo={p=>{setPage(p);setSelected(null);}}/>
    {page==="home"&&<HomePage search={query} category={category} setCategory={setCategory} onAdd={addToCart} onOpen={openProduct} wishlist={wishlist} toggleWish={toggleWish}/>}
    {page==="details"&&<ProductDetails product={selected} onBack={()=>setPage("home")} onAdd={()=>addToCart(selected)} wished={selected?wishlist.includes(selected.id):false} onWish={()=>selected&&toggleWish(selected.id)}/>}
    {page==="cart"&&<CartPage cart={cart} changeQty={changeQty} removeItem={removeItem} goTo={setPage} checkout={()=>setPage("checkout")}/>}
    {page==="wishlist"&&<main className="container-page py-7"><h1 className="text-2xl font-black">Your Wishlist</h1>{wishlist.length===0?<p className="mt-5 rounded-2xl bg-white p-8 text-center text-gray-500">Your wishlist is empty. Tap ♡ on a product to save it.</p>:<div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{products.filter(p=>wishlist.includes(p.id)).map(p=><div key={p.id} className="relative"><ProductCardFallback product={p} onOpen={()=>openProduct(p)} onAdd={()=>addToCart(p)} onRemove={()=>toggleWish(p.id)}/></div>)}</div>}</main>}
    {page==="checkout"&&<CheckoutPage cart={cart} onBack={()=>setPage("cart")} onPlaceOrder={placeOrder}/>}
    {page==="success"&&<main className="container-page py-16"><div className="mx-auto max-w-lg rounded-3xl bg-white p-10 text-center shadow-sm"><div className="text-6xl">🎉</div><h1 className="mt-4 text-2xl font-black">Demo order placed!</h1><p className="mt-2 text-sm text-gray-500">Thanks, {order?.form?.name || "shopper"}. This is a demo only; no real order or payment was created.</p><p className="mt-3 font-bold">Order total: ₹{(order?.total||0).toLocaleString("en-IN")}</p><button onClick={()=>setPage("home")} className="mt-6 rounded-xl bg-violet-700 px-6 py-3 font-bold text-white">Continue shopping</button></div></main>}
    <Footer goTo={setPage}/>
    {toast&&<div role="status" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">{toast}</div>}
  </div>;
}

function ProductCardFallback({product,onOpen,onAdd,onRemove}) {
  return <article className="rounded-2xl bg-white p-3 shadow-sm"><button onClick={onRemove} className="float-right text-xl text-rose-500">♥</button><button onClick={onOpen} className="w-full"><img src={product.image} alt={product.name} className="h-40 w-full rounded-xl bg-gray-50 object-contain p-3"/><h2 className="mt-3 text-left text-sm font-bold">{product.name}</h2></button><p className="mt-2 font-black">₹{product.price.toLocaleString("en-IN")}</p><button onClick={onAdd} className="mt-3 w-full rounded-xl bg-violet-700 py-2 text-xs font-bold text-white">Add to Cart</button></article>;
}