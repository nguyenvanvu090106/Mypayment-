import { useEffect } from  "react";
import { useCart } from "../../index"
import { Storage } from "../../index";
import { useNavigate} from "react-router-dom"
import "./Item.css";

interface ItemProps {
  name: string;
  src: string;
  prag:string
  price: number;
  
}

function Item({ name, src, prag, price }: ItemProps) {
  // lấy dữ liệu products từ context 
  const {Products, setProducts} = useCart();
  // lưu dữ liệu vào localStorage'
  useEffect(()=>{Storage.set("CartProducts",Products)},[Products]);
  // lấy trạng thái isLogginIn 
  const isLoggedId = Storage.get<string>("isLoggedIn",`${false}`);
  const navigate = useNavigate();
  const handleClick = (name: string, price: number) => {
    if (isLoggedId === "false"){
      alert("Vui lòng đăng nhập tài khoảng trên trang web");
      navigate("/signin");
      return;
    } 
    setProducts([...Products, {name, price}]);
  }
  return (
    <div className="card">
      <img src={src} alt={name} className="cardImage" />
      <div className="cardContent">
        <h3 className="cardName">{name}</h3>
        <p>{prag}</p>
        <span className="cardPrice">{price.toLocaleString('vi-VN')} VNĐ</span>
        <button className="cardButton" onClick={()=>handleClick(name, price)}>Thêm vào giỏ hàng</button>
      </div>
    </div>
  );
}

export default Item;