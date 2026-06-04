import { useState } from 'react'
import Empleados from './components/Empleados'
import Departamentos from './components/Departamentos'
import './App.css'

export default function App() {
  const [vista, setVista] = useState<'empleados' | 'departamentos'>('empleados')

  return (
    <div>
      <nav className="navbar">
        <span className="nav-brand">Gestión Empresarial</span>
        <div className="nav-links">
          <button
            className={vista === 'departamentos' ? 'active' : ''}
            onClick={() => setVista('departamentos')}
          >
            Departamentos
          </button>
          <button
            className={vista === 'empleados' ? 'active' : ''}
            onClick={() => setVista('empleados')}
          >
            Empleados
          </button>
        </div>
      </nav>

      <main>
        {vista === 'empleados' ? <Empleados /> : <Departamentos />}
      </main>
    </div>
  )
}