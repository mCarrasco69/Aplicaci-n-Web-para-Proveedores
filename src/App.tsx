import React, { useState, useEffect } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import Header from './components/Header'
import ProviderForm from './components/ProviderForm'
import ProviderList from './components/ProviderList'
import { Proveedor } from './types'
import { loadProveedores, saveProveedores } from './services/storage'

export default function App() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([])
  const [form, setForm] = useState<Proveedor>({
    id: '',
    empresa: '',
    contacto: '',
    telefono: '',
    direccion: '',
    email: ''
  })
  const [editMode, setEditMode] = useState(false)

  useEffect(() => {
    const data = loadProveedores()
    setProveedores(data)
  }, [])

  const reset = () => {
    setForm({ id: '', empresa: '', contacto: '', telefono: '', direccion: '', email: '' })
    setEditMode(false)
  }

  const save = () => {
    if (!form.empresa || !form.contacto || !form.telefono || !form.direccion || !form.email) {
      toast.error('Todos los campos son obligatorios')
      return
    }
    if (!editMode) {
      const nuevo = { ...form, id: crypto.randomUUID() }
      const updated = [...proveedores, nuevo]
      setProveedores(updated)
      saveProveedores(updated)
      toast.success('Proveedor creado')
    } else {
      const updated = proveedores.map(p => (p.id === form.id ? form : p))
      setProveedores(updated)
      saveProveedores(updated)
      toast.success('Proveedor actualizado')
    }
    reset()
  }

  const eliminar = (id: string) => {
    const updated = proveedores.filter(p => p.id !== id)
    setProveedores(updated)
    saveProveedores(updated)
    toast.success('Proveedor eliminado')
  }

  const handleEdit = (p: Proveedor) => {
    setForm(p)
    setEditMode(true)
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow">
      <Toaster />
      <Header />

      <ProviderForm form={form} setForm={setForm} onSave={save} onReset={reset} editMode={editMode} />

      <ProviderList proveedores={proveedores} onEdit={handleEdit} onDelete={eliminar} />
    </div>
  )
}
