import { useEffect, useState } from 'react';
import api from '../../api/apiClient';
import ProductRow from './ProductRow';
import ProductForm from './ProductForm';
import Modal from '../UI/Modal';

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const res = await api.get('/products');
    setProducts(res.data || []);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Eliminar producto?')) return;
    await api.delete(`/products/${id}`);
    setProducts((p) => p.filter((x) => x.id !== id));
  };

  const handleSaved = async () => {
    await load();
    setShowForm(false);
    setEditing(null);
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Productos</h2>
        <div className="flex items-center gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar..." className="p-2 border rounded" />
          <button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-primary text-white px-3 py-2 rounded">Nuevo</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        <table className="w-full text-sm">
          <thead className="text-left text-gray-500">
            <tr>
              <th className="p-2">Nombre</th>
              <th className="p-2">Stock</th>
              <th className="p-2">Min</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <ProductRow key={p.id} product={p} onEdit={() => { setEditing(p); setShowForm(true); }} onDelete={() => handleDelete(p.id)} />
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="4" className="p-4 text-center text-gray-500">No hay productos</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={showForm} onClose={() => { setShowForm(false); setEditing(null); }}>
        <ProductForm defaultValues={editing} onSaved={handleSaved} />
      </Modal>
    </div>
  );
}
