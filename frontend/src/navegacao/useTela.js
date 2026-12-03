import { useEffect, useState } from 'react'

// Guarda a tela no histórico do navegador para o botão "voltar" funcionar dentro do sistema.
export default function useTela() {
  const [tela, setTela] = useState('inicio')

  useEffect(() => {
    window.history.replaceState({ tela: 'inicio' }, '')
    const voltar = (evento) => setTela(evento.state?.tela ?? 'inicio')
    window.addEventListener('popstate', voltar)
    return () => window.removeEventListener('popstate', voltar)
  }, [])

  function ir(destino) {
    window.history.pushState({ tela: destino }, '', window.location.pathname)
    setTela(destino)
    window.scrollTo(0, 0)
  }

  return [tela, ir]
}
