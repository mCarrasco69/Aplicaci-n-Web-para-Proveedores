export interface Proveedor {
  id: string
  empresa: string
  contacto: string
  telefono: string
  direccion: string
  email: string
}

export type NuevoProveedor = Omit<Proveedor, 'id'>
