export type Departamento = {
  id: string;
  nombre: string;
  ubicacion?: string;
}

export type Empleado = {
  id: string;
  nombre: string;
  puesto: string;
  salario: number;
  departamento_id: string;
  departamentos?: Departamento;
}