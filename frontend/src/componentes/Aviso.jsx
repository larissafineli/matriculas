import { Info } from '@phosphor-icons/react'
import './Aviso.css'

export default function Aviso({ children, ...props }) {
  return <p className="aviso" {...props}><Info size={20} aria-hidden="true" /><span>{children}</span></p>
}
