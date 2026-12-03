import { BookOpen, GithubLogo } from '@phosphor-icons/react'
import './Rodape.css'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div>
        <p>Laboratório 03 de DIAW · Engenharia de Software, PUC Minas</p>
        <p><BookOpen size={20} aria-hidden="true" />Protótipo com dados fictícios</p>
        <p><GithubLogo size={20} aria-hidden="true" />Feito por Larissa Fineli</p>
      </div>
    </footer>
  )
}
