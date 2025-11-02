import {useState} from "react"; 
import {Item} from '../index'; 

let Datas = [{
  id : 1,
  name : "iphone 14 pro max", 
  src: "C:/Users/admin/OneDrive/Desktop/dummy/payment/src/assets/img/tải xuống.png", 
  price: 200000
}]

function Home(){
  const [datas, setDatas] = useState(Datas);
  return (
    <>
    Đây là trang chủ
    {datas.map(data => (<Item key={data.id} name={data.name} src={data.src} price={data.price}/>))}
    </>
  )
}
export default Home; 