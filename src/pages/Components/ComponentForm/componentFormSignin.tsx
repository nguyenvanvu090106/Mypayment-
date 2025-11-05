
import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import { Storage } from "../../index";
import Input from "../ComponentsInput/componentInput";
import  "./Form.css";


function FormSignin(){
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleChangeName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  }; 
  const handleChangePass = (e : React.ChangeEvent<HTMLInputElement>) => {
    setPass(e.target.value);
  }
  const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // gửi request lấy tất cả các tài khoảng và mật khẩu
    // check tài khoản có tồn tại tròng csdl
    // so sánh với mật khậu
    Storage.set("isLoggedIn", true);
    navigate("/");
  }
  return (
  <form action="" onSubmit={handleSubmit}>
    <h3>Đăng nhập</h3>  
      <Input
        label="Tên đăng nhập"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChangeName}
      />
      <Input
        label="Mật khẩu"
        type="password"
        placeholder="Enter your password"
        value={pass}
        onChange={handleChangePass}
      />
      <br />
      <button type="submit">Đăng Nhập</button>
      <span>Chưa co tài khoản? <Link to="/signup">Dăng ký</Link></span>
  </form>
  )
}
export default FormSignin; 