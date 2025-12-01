export default function DashboardCard({ title, value, hint }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
      {hint && <p className="text-xs text-green-600 mt-2">{hint}</p>}
    </div>
  );
}
