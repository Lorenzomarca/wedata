
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import MeuPerfil from './pages/MeuPerfil'
import OutrosPerfis from './pages/OutrosPerfis'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<MeuPerfil />} />
        <Route path="/perfis" element={<OutrosPerfis />} />
      </Routes>
    </>
  )
}

export default App
