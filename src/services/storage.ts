import { Proveedor } from '../types'

const KEY = 'proveedores'

export function loadProveedores(): Proveedor[] {
  const data = localStorage.getItem(KEY)
  if (!data) return []
  try {
    const arr = JSON.parse(data) as any[]
    return arr.map(a => ({
      id: a.id ?? '',
      empresa: a.empresa ?? a.nombre ?? '',
      contacto: a.contacto ?? '',
      telefono: a.telefono ?? '',
      direccion: a.direccion ?? '',
      email: a.email ?? ''
    }))
  } catch (e) {
    return []
  }
}

export function saveProveedores(list: Proveedor[]) {
  localStorage.setItem(KEY, JSON.stringify(list))
}
