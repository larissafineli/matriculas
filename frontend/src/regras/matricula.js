// As regras de matrícula ficam no back-end (Spring Boot). Aqui só a contagem exibida na tela.
export const totalPorTipo = (estado, tipo) => estado.matriculas.filter((m) => m.tipo === tipo).length
