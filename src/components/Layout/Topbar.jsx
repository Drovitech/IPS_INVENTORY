import { FiMenu, FiBell } from 'react-icons/fi';
import logo from "../../assets/react.svg"; // <-- ESTA LÍNEA ES LA QUE FALTABA

export default function Topbar({ onToggle }) {
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b md:ml-64">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded hover:bg-gray-100" onClick={onToggle}>
          <FiMenu />
        </button>
        <img src={logo} alt="logo" className="h-7" />
        <h1 className="text-lg font-semibold">Dashboard</h1>
      </div>

      <div className="flex items-center gap-4">
        <FiBell />
        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">MG</div>
      </div>
    </header>
  );
}
