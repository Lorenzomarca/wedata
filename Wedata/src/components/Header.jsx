import { Link, useLocation } from 'react-router-dom'

function Header() {
  const local = useLocation()

  return (
    <header className="header">
      <Link to="/" className="logo-link">
        <img
          src="/download.png"
          alt="MSBY"
          className="logo"
        />
      </Link>

      <nav>
        <Link
          to="/"
          className={local.pathname === '/' ? 'ativo' : ''}
        >
          Meu perfil
        </Link>

        <Link
          to="/perfis"
          className={local.pathname === '/perfis' ? 'ativo' : ''}
        >
          Outros perfis
        </Link>
      </nav>
    </header>
  )
}

export default Header