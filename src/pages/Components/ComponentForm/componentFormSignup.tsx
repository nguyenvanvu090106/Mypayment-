import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Input from "../ComponentsInput/componentInput";
import Styles from "./FormSignin.module.css";

function FormSignup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const navigate = useNavigate();

  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value);
  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
  const handleChangePass = (e: React.ChangeEvent<HTMLInputElement>) => setPass(e.target.value);
  const handleChangeConfirmPass = (e: React.ChangeEvent<HTMLInputElement>) => setConfirmPass(e.target.value);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ name, email, pass, confirmPass });
    if (name.length < 6) {
      alert("Tên đăng nhập phải lớn hơn 6 kí tự");
      setName("");
      return;   
    }
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)){
      alert("Email không hợp lệ");
      setEmail("");
      return;
    }
    if (pass.length < 6){
      alert("Mật khẩu phải dài hơn 6 kí tự");
      setPass("");
      return ; 
    }
    if (pass !== confirmPass) {
      alert("Mật khẩu không trùng lặp");
      setConfirmPass("");
      return;
    }
    // lưu vào data base 
    // chuyển qua trang đăng nhập 
    alert("Đăng ký tài khoản thanh cong");
    const data = {
      name : name,
      email : email,
      pass : pass
    }
    // fetch("http://localhost:3000/api/auth/login", {method : "POST", body : JSON.stringify(data)});
    
    navigate("/signin"); 



  };

  return (
    <form className={Styles.form} onSubmit={handleSubmit}>
      <h3>Đăng ký</h3>

      <Input
        label="Tên đăng nhập"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChangeName}
      />
      <Input
        label="Email"
        type="text"
        placeholder="Enter your email"
        value={email}
        onChange={handleChangeEmail}
      />
      <Input
        label="Mật khẩu"
        type="password"
        placeholder="Enter your password"
        value={pass}
        onChange={handleChangePass}
      />
      <Input
        label="Nhập lại mật khẩu"
        type="password"
        placeholder="Enter your password"
        value={confirmPass}
        onChange={handleChangeConfirmPass}
      />  
      <br />
      <button type="submit">Đăng ký tài khoản</button>
      <br />
      <h4 style={{display:"inline"}}>
      Đã có tài khoảng?</h4>
      <h4 className={Styles.link} style={ {display:"inline"}}><Link to="/signin">Đăng nhập</Link></h4>
    </form>
  );
}

export default FormSignup;
