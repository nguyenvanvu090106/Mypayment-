import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../../../assets/img/logo.jpg";
import {useCart, Storage} from "../../index";

import "./Navbar.css";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(()=>
    Storage.get<boolean>("isLoggedIn",false)
  );
  // lấy products trong context
  const {Products, setProducts} = useCart();

  const handleLogout = () => {
    setIsLoggedIn(false);
    setProducts([]); 
    Storage.remove("isLoggedIn");
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    Storage.set("isLoggedIn", true);
    const products = Storage.get("CartProducts",[]);
    setProducts(products);
  };

  return (
    <nav className="navbar">
      <img src={logo} alt="Logo" className="logo" />

      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>

        {isLoggedIn ? (
          <>
            <Link to="/user" className="nav-link">Tài khoản</Link>
            <button className="logout-btn" onClick={handleLogout} style={{ color: "red" }}>Đăng xuất</button>
          </>

        ) : (
          <>
            <Link to="/signup" className="nav-link">Đăng ký</Link>
            <Link to="/signin" className="nav-link" onClick={handleLogin}>Đăng nhập</Link>
          </>
        )}

        <Link to="/cart" className="nav-link cart">
          🛒 Giỏ hàng <span className="cart-count">{Products.length}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
