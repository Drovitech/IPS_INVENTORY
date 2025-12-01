import Charts from './Charts';

export default function Reports() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h3 className="font-semibold">Reportes</h3>
        <p className="text-sm text-gray-600">Gráficas básicas de ejemplo.</p>
      </div>

      <Charts />
    </div>
  );
}
