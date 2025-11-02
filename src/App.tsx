// File App.jsx của bạn nên trông như thế này
import {Link, Routes, Route} from 'react-router-dom'; 
import { Home, Signin, Signup} from "./pages/index"; 
import './App.css'

function App() {
  return (
    <>
      <nav className="navbar">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/signup" className="nav-link">Đăng ký</Link>
          <Link to="/signin" className="nav-link">Đăng nhập</Link>
      </nav>
      
      <div>
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/signup" element={<Signup/>}></Route>
          <Route path="/signin" element={<Signin/>}></Route>
        </Routes>
      </div>
    </>
  )
}

export default App