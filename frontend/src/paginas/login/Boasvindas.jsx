import { CalendarCheck, LockKey, UsersThree } from '@phosphor-icons/react'

const motivos = [
  [CalendarCheck, 'Matrícula dentro do período, sem fila'],
  [UsersThree, 'Turmas e vagas sempre à vista'],
  [LockKey, 'Cada perfil vê só o que é seu'],
]

export default function Boasvindas() {
  return (
    <section className="boasvindas">
      <div>
        <h1>Que bom ver você.</h1>
        <ul>
          {motivos.map(([Icone, texto]) => (
            <li key={texto}><Icone size={28} aria-hidden="true" />{texto}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
