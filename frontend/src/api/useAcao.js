import { useState } from 'react'

// Executa uma chamada à API, recarrega os dados e guarda a mensagem de erro (se houver).
export default function useAcao(recarregar) {
  const [erro, setErro] = useState('')

  async function agir(chamada) {
    setErro('')
    try {
      await chamada()
      await recarregar()
      return true
    } catch (e) {
      setErro(e.message)
      return false
    }
  }

  return [erro, agir]
}
