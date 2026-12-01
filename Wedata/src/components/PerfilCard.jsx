
import { useState } from 'react'

function PerfilCard({ perfil }) {
  const [curtidas, setCurtidas] = useState(perfil.curtidas)
  const [curtido, setCurtido] = useState(false)

  function curtir() {
    if (curtido) {
      setCurtidas(curtidas - 1)
    } else {
      setCurtidas(curtidas + 1)
    }

    setCurtido(!curtido)
  }

  return (
    <div className="perfil-card">
      <div className="perfil-foto-container">
        <img
          src={perfil.foto}
          alt={`Foto de ${perfil.nome}`}
          className="foto-perfil"
        />
      </div>

      <div className="perfil-info">
        <h3>{perfil.nome}</h3>

        <p className="perfil-profissao">
          {perfil.profissao}
          {perfil.idade && ` · ${perfil.idade} anos`}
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
  )
}

export default PerfilCard
