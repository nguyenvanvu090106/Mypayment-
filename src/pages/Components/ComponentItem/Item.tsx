
interface ItemProps {
  name :string; 
  src: string; 
  price: number;
}

function Item({ name, src, price}: ItemProps) {
  return(
    <>
    <div>
      <img src={src} alt="ảnh thay thế" />
      <h3>{name}</h3>
      <span>{price}</span>
      <button>Mua</button>
    </div>
    </>
  )
}
export default Item; 