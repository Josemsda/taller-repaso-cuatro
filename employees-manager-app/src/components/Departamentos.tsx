import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Departamento } from '../types'

export default function Departamentos() {
  const [departamentos, setDepartamentos] = useState<Departamento[]>([])
  const [nombre, setNombre] = useState('')
  const [ubicacion, setUbicacion] = useState('')
  const [editando, setEditando] = useState<Departamento | null>(null)

  useEffect(() => {
    cargarDepartamentos()
  }, [])

  async function cargarDepartamentos() {
    const { data } = await supabase.from('departamentos').select('*')
    if (data) setDepartamentos(data)
  }

  async function guardar() {
    if (!nombre.trim()) return alert('El nombre es requerido')

    if (editando) {
      await supabase.from('departamentos').update({ nombre, ubicacion }).eq('id', editando.id)
    } else {
      await supabase.from('departamentos').insert({ nombre, ubicacion })
    }

    setNombre('')
    setUbicacion('')
    setEditando(null)
    cargarDepartamentos()
  }

  async function eliminar(id: string) {
    if (!confirm('¿Eliminar este departamento?')) return
    await supabase.from('departamentos').delete().eq('id', id)
    cargarDepartamentos()
  }

  function editar(dep: Departamento) {
    setEditando(dep)
    setNombre(dep.nombre)
    setUbicacion(dep.ubicacion || '')
  }

  return (
    <div className="container">
      <h2>Gestión de Departamentos</h2>

      <div className="form-card">
        <h3>{editando ? 'Editar Departamento' : 'Añadir Nuevo Departamento'}</h3>
        <div className="form-row">
          <input placeholder="Nombre del Departamento" value={nombre} onChange={e => setNombre(e.target.value)} />
          <input placeholder="Ubicación (Ej: Piso 3)" value={ubicacion} onChange={e => setUbicacion(e.target.value)} />
          <button onClick={guardar}>{editando ? 'Actualizar' : 'Añadir Departamento'}</button>
          {editando && <button className="btn-cancel" onClick={() => { setEditando(null); setNombre(''); setUbicacion('') }}>Cancelar</button>}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Ubicación</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {departamentos.map(dep => (
            <tr key={dep.id}>
              <td>{dep.nombre}</td>
              <td>{dep.ubicacion || '-'}</td>
              <td>
                <button className="btn-edit" onClick={() => editar(dep)}>Editar</button>
                <button className="btn-delete" onClick={() => eliminar(dep.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}