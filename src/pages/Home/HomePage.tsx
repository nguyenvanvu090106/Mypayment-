import {useState} from "react"; 
import {Item} from '../index'; 
import Navbar from '../Components/ComponentHomes/navbar';
import lenovoLogo from '../../assets/img/lenovolog2024.webp';
import "./Home.css";
let Datas = [{
  id : 1,
  name : "Lenovo log 2024", 
  src: lenovoLogo,
  prag : "Laptop lenovo log 2024",
  price: 200000
},
{
  id : 2,
  name : "Lenovo log 2024", 
  src: lenovoLogo,
  prag : "Laptop lenovo log 2024",
  price: 200000
},
{
  id : 3,
  name : "Lenovo log 2024", 
  src: lenovoLogo,
  prag : "Laptop lenovo log 2024",
  price: 200000
}, 
{
  id : 4,
  name : "Lenovo log 2024", 
  src: lenovoLogo,
  prag : "Laptop lenovo log 2024",
  price: 200000
}, 
{
  id : 5,
  name : "Lenovo log 2024", 
  src: lenovoLogo,
  prag : "Laptop lenovo log 2024",
  price: 200000
}, 
{
  id : 6,
  name : "Lenovo log 2024", 
  src: lenovoLogo,
  prag : "Laptop lenovo log 2024",
  price: 200000
}
]; 
Datas = [...Datas];

function Home(){
  const [datas, setDatas] = useState(Datas);
  return (
    <div className="home">
    <Navbar></Navbar>
    <div className="container">
    {datas.map(data => (<Item key={data.id} id={data.id} name={data.name} prag={data.prag} src={data.src} price={data.price}/>))}
    </div>
    </div>
  )
}
export default Home; 