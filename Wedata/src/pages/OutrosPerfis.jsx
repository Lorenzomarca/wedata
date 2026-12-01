
import PerfilCard from '../components/PerfilCard'

function OutrosPerfis() {
  const perfis = [
    {
      id: 1,
      nome: 'Yan',
      profissao: 'Estudante',
      idade: 18,
      descricao: 'Aluno do curso de tecnologia do SENAI.',
      curtidas: 26,
      foto: '/yan.jpg'
    },
    {
      id: 2,
      nome: 'Marina',
      profissao: 'Estudante',
      idade: 15,
      descricao: 'Aluna do curso de tecnologia do SENAI. E é muito boboca.',
      curtidas: 42,
      foto: '/marina.jpg'
    },
    {
      id: 3,
      nome: 'Antonio',
      profissao: 'Estudante e lutador de muay thai',
      idade: 16,
      descricao: 'Aluno do curso de tecnologia do SENAI, e é o menor da turma.',
      curtidas: 18,
      foto: '/antonio.jpg'
    },
    {
      id: 4,
      nome: 'Felipe',
      profissao: 'Estudante e desenvolvedor',
      idade: 17,
      descricao: 'Aluno do curso de tecnologia do SENAI, e tenta sempre farmar aura.',
      curtidas: 35,
      foto: '/felipe.jpg'
    },
    {
      id: 5,
      nome: 'Gustavo',
      profissao: 'Estudante e marcineiro',
      idade: 17,
      descricao: 'Aluno do curso de tecnologia do SENAI e trabalha de marcineiro.',
      curtidas: 31,
      foto: '/gustavo.jpg'
    },
    {
      id: 6,
      nome: 'Luan',
      profissao: 'Professor e nas horas vagas, O GOAT',
      idade: null,
      descricao: 'Professor do curso de tecnologia, o maior professor da comunidade SENAI e o mais aurudo que atingiu a supremacia da aura.',
      curtidas: 56,
      foto: '/luan.jpg'
    },
    {
        id: 7,
        nome: "Miguel Soares",
        profissao: "Estudante e Desenvolvedor.",
        idade: 16,
        descricao: "Aluno do curso de tecnologia do SENAI e co-fundador da TECH DUO.",
        curtidas: 28,
        foto: '/miguel.jpg'
    }
  ]

  return (
    <main className="pagina outros-perfis">
      <div className="titulo-pagina">
        <h1>Outros perfis</h1>
        <p>Conheça os integrantes da comunidade.</p>
      </div>

      <div className="perfis-grid">
        {perfis.map((perfil) => (
          <PerfilCard
            key={perfil.id}
            perfil={perfil}
          />
        ))}
      </div>
    </main>
  )
}

export default OutrosPerfis
