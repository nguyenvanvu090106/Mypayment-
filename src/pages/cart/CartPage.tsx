import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NavbarCart, ItemCart, Storage, useCart } from "../index";
import "./CartPage.css";

interface Product {
  id: number;
  name: string;
  src: string; 
  price: number;
  count: number
  total: number;
}

function Cart() {
  const {Products, setProducts} = useCart();
  useEffect(()=>{Storage.set("CartProducts",Products)},[Products]);
  const navigate = useNavigate();

  const handleOnClickNav = () => {
    navigate(-1);
  };
  const handleIncrease = (id: number) => {
  setProducts(prev => prev.map(item => 
    item.id === id ? { ...item, count: item.count + 1, total: item.price * (item.count + 1) } : item
  ));
};

const handleDecrease = (id: number) => {
  setProducts(prev => prev.map(item => 
  item.id === id && item.count > 1
      ? { ...item, count: item.count - 1 , total: item.price * (item.count - 1) }
      : item
  ));
};
const handleRemove = (id: number) => {
  setProducts(prev => prev.filter(item => item.id !== id));
}
console.log("cart",Products)

  return (
    <div className="cart-container">
      <NavbarCart onClick={handleOnClickNav} />
      
      <div className="cart-list">
        {Products.map((product) => (
          <ItemCart
            key={product.id}
            id={product.id}
            name={product.name}
            src={product.src}
            price={product.price}
            count={product.count}
            total={product.total}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove = {handleRemove}
          />
        ))}
      </div>
    </div>
  );
}

export default Cart;
