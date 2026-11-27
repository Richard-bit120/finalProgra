import { Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function MainLayout() {
  const { logout } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow">
        <h1 className="text-xl font-bold text-gray-800">Mesa de Examen</h1>
        <button onClick={logout} className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600">
          Salir
        </button>
      </header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}
