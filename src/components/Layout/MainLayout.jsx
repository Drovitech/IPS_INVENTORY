import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function MainLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-lightGray font-sans">
      <Sidebar />
      <Topbar onToggle={() => setOpen((v) => !v)} />
      {/* Mobile slide-out sidebar */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white p-4">
            <Sidebar />
          </div>
        </div>
      )}

      <main className="p-4 md:ml-64">
        <Outlet />
      </main>
    </div>
  );
}
