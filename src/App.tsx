// File App.jsx của bạn nên trông như thế này
import {Link, Routes, Route} from 'react-router-dom'; 
import { Home, Signin, Signup, User, Cart} from "./pages/index"; 
import './App.css'

function App() {
  return (
      <div>
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/signup" element={<Signup/>}></Route>
          <Route path="/signin" element={<Signin/>}></Route>
          <Route path="/user" element={<User/>}></Route>
          <Route path ="/cart" element={<Cart/>}></Route>
        </Routes>
      </div>
  )
}

export default App