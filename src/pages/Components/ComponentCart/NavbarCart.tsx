import imgage from "../../../assets/img/mũi tên.jpg";
import "./NavbarCart.css"; 
function NavbarCart({onClick}:{onClick:()=>void})  {
  return (
    <nav className="navbar">
    <button onClick={onClick}> 
      <img src={imgage} alt="" className="heading" />
    </button>
    <h2>Giỏ hàng của bạn</h2>
    <div></div>
    </nav>
  )
}

export default NavbarCart