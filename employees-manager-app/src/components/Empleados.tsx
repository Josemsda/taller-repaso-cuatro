import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Empleado, Departamento } from '../types'

export default function Empleados() {
  const [empleados, setEmpleados] = useState<Empleado[]>([])
  const [departamentos, setDepartamentos] = useState<Departamento[]>([])
  const [nombre, setNombre] = useState('')
  const [puesto, setPuesto] = useState('')
  const [salario, setSalario] = useState('')
  const [departamentoId, setDepartamentoId] = useState('')
  const [editando, setEditando] = useState<Empleado | null>(null)

  useEffect(() => {
    cargarEmpleados()
    cargarDepartamentos()
  }, [])

  async function cargarEmpleados() {
    const { data } = await supabase
      .from('empleados')
      .select('*, departamentos(nombre)')
    if (data) setEmpleados(data)
  }

  async function cargarDepartamentos() {
    const { data } = await supabase.from('departamentos').select('*')
    if (data) setDepartamentos(data)
  }

  async function guardar() {
    if (!nombre.trim() || !puesto.trim() || !salario || !departamentoId)
      return alert('Todos los campos son requeridos')

    if (editando) {
      await supabase.from('empleados').update({
        nombre, puesto, salario: Number(salario), departamento_id: departamentoId
      }).eq('id', editando.id)
    } else {
      await supabase.from('empleados').insert({
        nombre, puesto, salario: Number(salario), departamento_id: departamentoId
      })
    }

    setNombre('')
    setPuesto('')
    setSalario('')
    setDepartamentoId('')
    setEditando(null)
    cargarEmpleados()
  }

  async function eliminar(id: string) {
    if (!confirm('¿Eliminar este empleado?')) return
    await supabase.from('empleados').delete().eq('id', id)
    cargarEmpleados()
  }

  function editar(emp: Empleado) {
    setEditando(emp)
    setNombre(emp.nombre)
    setPuesto(emp.puesto)
    setSalario(String(emp.salario))
    setDepartamentoId(emp.departamento_id)
  }

  return (
    <div className="container">
      <h2>Gestión de Empleados</h2>

      <div className="form-card">
        <h3>{editando ? 'Editar Empleado' : 'Añadir Nuevo Empleado'}</h3>
        <div className="form-row">
          <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
          <input placeholder="Puesto (Ej: Desarrollador)" value={puesto} onChange={e => setPuesto(e.target.value)} />
          <input placeholder="Salario" type="number" value={salario} onChange={e => setSalario(e.target.value)} />
          <select value={departamentoId} onChange={e => setDepartamentoId(e.target.value)}>
            <option value="">Seleccionar Departamento</option>
            {departamentos.map(dep => (
              <option key={dep.id} value={dep.id}>{dep.nombre}</option>
            ))}
          </select>
          <button onClick={guardar}>{editando ? 'Actualizar' : 'Añadir Empleado'}</button>
          {editando && <button className="btn-cancel" onClick={() => { setEditando(null); setNombre(''); setPuesto(''); setSalario(''); setDepartamentoId('') }}>Cancelar</button>}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Puesto</th>
            <th>Departamento</th>
            <th>Salario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map(emp => (
            <tr key={emp.id}>
              <td>{emp.nombre}</td>
              <td>{emp.puesto}</td>
              <td>{emp.departamentos?.nombre || '-'}</td>
              <td>${emp.salario.toLocaleString()}</td>
              <td>
                <button className="btn-edit" onClick={() => editar(emp)}>Editar</button>
                <button className="btn-delete" onClick={() => eliminar(emp.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}