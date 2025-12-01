import { useEffect, useState } from 'react';
import DashboardCard from './DashboardCard';
import ActivityList from './ActivityList';
import api from '../../api/apiClient';

export default function Dashboard() {
  const [productsCount, setProductsCount] = useState(0);
  const [lowStock, setLowStock] = useState(0);
  const [movementsToday, setMovementsToday] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const { data: products } = await api.get('/products');
        setProductsCount(products.length);
        setLowStock(products.filter((p) => p.stock <= (p.minStock ?? 0)).length);

        const { data: movements } = await api.get('/movements');
        const today = new Date().toISOString().slice(0, 10);
        const todayMov = movements.filter((m) => m.date && m.date.slice(0, 10) === today);
        setMovementsToday(todayMov.length);
        setActivities(movements.slice().reverse().slice(0, 6).map((m) => ({
          id: m.id,
          type: m.type,
          title: `${m.type === 'entrada' ? 'Entrada' : 'Salida'} - ${m.qty} x ${m.productName || m.productId}`,
          user: m.user || 'Sistema',
          date: m.date
        })));
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard title="Total Productos" value={productsCount} hint="+12%" />
        <DashboardCard title="Stock Bajo" value={lowStock} hint="-3" />
        <DashboardCard title="Movimientos Hoy" value={movementsToday} hint="+23%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="font-semibold mb-4">Resumen</h3>
            <p className="text-sm text-gray-600">Panel sencillo con métricas esenciales. Expande según necesidades.</p>
          </div>
        </div>

        <ActivityList items={activities} />
      </div>
    </div>
  );
}
