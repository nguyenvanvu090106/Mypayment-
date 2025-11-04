import {createContext, useContext} from 'react'; 
import React from 'react';
import {Storage} from "../pages/index"; 
// context quản lý sản phẩm trong giỏ hàng khi người dùng thêm vào 

interface Product {
  // id: number;
  name: string;
  price: number;
}
interface ICartContext {
  Products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>
}

const CartContext = createContext<ICartContext | undefined>(undefined);
interface IProps {
  children: React.ReactNode
}

function CartProvider({ children }: IProps) {
  // lấy tất cả sản phẩm từ localstorage
  const [Products, setProducts] = React.useState<Product[]>(()=>{
    return Storage.get<Product[]>("CartProducts",[]);
});

  return <CartContext.Provider value={{Products, setProducts}}>{children}</CartContext.Provider>; 
}
function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart() phải được dùng bên trong <CartProvider>');
  }
  return context;
}


export { CartContext, CartProvider, useCart };
