export default function ActivityList({ items = [] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h4 className="font-semibold mb-3">Actividad Reciente</h4>
      <ul className="space-y-3 text-sm">
        {items.length === 0 && <li className="text-gray-500">Sin actividad</li>}
        {items.map((it) => (
          <li key={it.id} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded p-2 bg-green-50 text-green-600">{it.type === 'entrada' ? 'E' : 'S'}</div>
            <div>
              <div className="font-medium">{it.title}</div>
              <div className="text-xs text-gray-500">{it.user} • {new Date(it.date).toLocaleString()}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
