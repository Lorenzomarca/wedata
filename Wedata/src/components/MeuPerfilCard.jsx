import { useState } from 'react'

function MeuPerfil() {
  const [curtidas, setCurtidas] = useState(36)
  const [curtido, setCurtido] = useState(false)

  const perfil = {
    nome: 'Lorenzo Marca',
    profissao: 'Estudante e Desenvolvedor',
    idade: 16,
    descricao: 'Estudante de tecnologia, apaixonado por programação e desenvolvimento web e mobile. Sempre em busca de aprender coisas novas e compartilhar conhecimento com a comunidade, E co-fundador da TECH DUO, com o Miguel Soares.',
    foto: '/lorenzette.jpg'
  }

  function curtir() {
    if (curtido) {
      setCurtidas(curtidas - 1)
    } else {
      setCurtidas(curtidas + 1)
    }

    setCurtido(!curtido)
  }

  return (
    <main className="pagina meu-perfil">

      <div className="meu-perfil-card">

        <img
          src={perfil.foto}
          alt={`Foto de ${perfil.nome}`}
          className="foto-perfil"
        />

        <div className="perfil-info">
          <h3>{perfil.nome}</h3>

          <p>
            {perfil.profissao} · {perfil.idade} anos
          </p>

          <p className="descricao">
            {perfil.descricao}
          </p>
        </div>

        <button
          className={`curtir ${curtido ? 'curtido' : ''}`}
          onClick={curtir}
        >
          {curtido ? '♥' : '♡'} {curtidas}
        </button>

      </div>
    </main>
  )
}

export default MeuPerfil