
import './ItemCart.css'

interface ItemProps {
  id: number;
  name: string;
  src: string;
  price: number;
  count: number;
  total: number
  onIncrease :(id: number) => void
  onDecrease :(id: number) => void
  onRemove :(id: number) => void
}

function ItemCart({id, name, src, price, count,total, onIncrease, onDecrease, onRemove }: ItemProps) {

  return (
    <div className="item-cart">
      <input type="checkbox" className="item-checkbox" />
      <img src={src} alt={name} className="item-image" />
      <div className="item-info">
        <h4 className="item-name">{name}</h4>
        <strong className="item-price">{price.toLocaleString()}đ</strong>
        <div className="item-actions">
          <button onClick={() => onDecrease(id)}>−</button>
          <span className="item-count">  {count}  </span>
          <button onClick={() => onIncrease(id)}>+</button>
          <h5>{total}</h5>
          <button onClick={() => onRemove(id)}>X</button>
        </div>
      </div>
    </div>
  );
}

export default ItemCart;
