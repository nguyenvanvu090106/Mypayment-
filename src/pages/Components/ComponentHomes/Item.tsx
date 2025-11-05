import { useEffect, useState } from  "react";
import { useCart } from "../../index"
import { Storage } from "../../index";
import { useNavigate} from "react-router-dom"
import "./Item.css";

interface ItemProps {
  id: number;
  name: string;
  src: string;
  prag:string
  price: number;
  
}

function Item({ id, name, src, prag, price }: ItemProps) {
  // lấy dữ liệu products từ context 
  const {Products, setProducts} = useCart();
  // lưu dữ liệu vào localStorage'
  useEffect(()=>{Storage.set("CartProducts",Products)},[Products]);
  // lấy trạng thái isLogginIn 
  const isLoggedId = Storage.get<string>("isLoggedIn",`${false}`);
  // navigate
  const navigate = useNavigate();
  // tạo count để đếm số lượng sản phậm hiện tại 
  const [count, setCount] = useState(1);
  const handleClick = (id : number,name: string,src: string,  price: number, count: number) => {
    if (isLoggedId === "false"){
      alert("Vui lòng đăng nhập tài khoảng trên trang web");
      navigate("/signin");
      return;
    } 
    let product = Products.find((item) => item.id === id);
    if (product){
      product.count += count;
      product.total = product.count * product.price;
      setProducts([...Products]);
    }
    else{
      setProducts([...Products, {id, name,src, price, count, total : count * price}]);
    }

    setCount(1); 
  }

  return (
    <div className="card">
      <img src={src} alt={name} className="cardImage" />
      <div className="cardContent">
        <h3 className="cardName">{name}</h3>
        <p>{prag}</p>
        <span className="cardPrice">{price} VNĐ</span>
        <div className="quantityControl">
        <span>    Số lượng    </span>
        <button className="quantityBtn" onClick={() => setCount((q) => (q > 1 ? q - 1 : 1)) }>−</button>
        <span className="quantityValue">  {count}  </span>
        <button  className="quantityBtn" onClick={() => setCount(count + 1)}>+</button>
        </div>
  
        <button className="cardButton" onClick={()=>handleClick(id, name, src, price, count)}>Thêm vào giỏ hàng</button>
      </div>
    </div>
  );
}

export default Item;