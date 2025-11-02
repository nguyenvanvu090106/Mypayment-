
import Styles from "./input.module.css";

interface InputProps {
  label: string;
  type: string;
  placeholder: string;
  value : string; 
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}
function Input({ label, type, placeholder, value, onChange }: InputProps) {
  return (
    <>
    <label htmlFor="" className={Styles.label}>{label}</label>
    <input type={type} placeholder={placeholder} className={Styles.input} value ={value} onChange={onChange}/>
    </>
  )
}

export default Input; 