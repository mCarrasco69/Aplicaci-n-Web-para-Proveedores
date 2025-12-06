import React from 'react'
import { Proveedor } from '../types'

type Props = {
  proveedores: Proveedor[]
  onEdit: (p: Proveedor) => void
  onDelete: (id: string) => void
}

export default function ProviderList({ proveedores, onEdit, onDelete }: Props) {
  return (
    <table className="w-full mt-6 border">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2 border">Empresa</th>
          <th className="p-2 border">Contacto</th>
          <th className="p-2 border">Teléfono</th>
          <th className="p-2 border">Dirección</th>
          <th className="p-2 border">Email</th>
          <th className="p-2 border">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {proveedores.map(p => (
          <tr key={p.id}>
            <td className="p-2 border">{p.empresa}</td>
            <td className="p-2 border">{p.contacto}</td>
            <td className="p-2 border">{p.telefono}</td>
            <td className="p-2 border">{p.direccion}</td>
            <td className="p-2 border">{p.email}</td>
            <td className="p-2 border flex gap-2">
              <button
                className="bg-yellow-500 text-white px-2 py-1 rounded"
                onClick={() => onEdit(p)}
              >
                Editar
              </button>
              <button
                className="bg-red-600 text-white px-2 py-1 rounded"
                onClick={() => onDelete(p.id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
