import { Link, NavLink } from 'react-router-dom';
import { FiHome, FiBox, FiLogOut } from 'react-icons/fi';

export default function Sidebar({ mobileOpen, onClose }) {
  const menu = [
    { to: '/', label: 'Dashboard', icon: <FiHome /> },
    { to: '/products', label: 'Productos', icon: <FiBox /> },
    { to: '/entries', label: 'Entradas' },
    { to: '/exits', label: 'Salidas' },
    { to: '/reports', label: 'Reportes' },
    { to: '/providers', label: 'Proveedores' },
    { to: '/users', label: 'Usuarios' }
  ];

  return (
    <aside className={`bg-white shadow-md w-64 p-4 fixed inset-y-0 left-0 z-30 transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform`}>
      <div className="mb-6">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="logo" className="h-8"/>
          <span className="font-semibold">IPS Inventory</span>
        </Link>
      </div>
      <nav className="space-y-1">
        {menu.map((m) => (
          <NavLink
            key={m.to}
            to={m.to}
            className={({isActive}) => `flex items-center gap-3 p-2 rounded-lg text-sm ${isActive ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            {m.icon}
            <span>{m.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto pt-6">
        <button className="w-full text-left p-2 rounded-md hover:bg-gray-100">Cerrar sesión <FiLogOut className="inline ml-2"/></button>
      </div>
    </aside>
  );
}
