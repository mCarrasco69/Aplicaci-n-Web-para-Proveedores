import React from 'react'
import { Proveedor } from '../types'

type Props = {
  form: Proveedor
  setForm: (f: Proveedor) => void
  onSave: () => void
  onReset: () => void
  editMode: boolean
}

type Field = 'empresa' | 'contacto' | 'telefono' | 'direccion' | 'email'

export default function ProviderForm({ form, setForm, onSave, onReset, editMode }: Props) {
  const fields: Field[] = ['empresa', 'contacto', 'telefono', 'direccion', 'email']

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        {fields.map(field => (
          <input
            key={field}
            placeholder={field.toUpperCase()}
            className="border p-2 rounded"
            value={(form as any)[field]}
            onChange={e => setForm({ ...form, [field]: e.target.value } as Proveedor)}
          />
        ))}
      </div>

      <div className="mb-4">
        <button
          onClick={onSave}
          className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
        >
          {editMode ? 'Actualizar' : 'Agregar'}
        </button>

        {editMode && (
          <button onClick={onReset} className="bg-gray-500 text-white px-4 py-2 rounded">
            Cancelar
          </button>
        )}
      </div>
    </div>
  )
}
