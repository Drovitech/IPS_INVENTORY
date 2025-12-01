import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const sample = [
  { date: 'Ene', value: 30 },
  { date: 'Feb', value: 45 },
  { date: 'Mar', value: 28 },
  { date: 'Abr', value: 55 },
  { date: 'May', value: 40 },
];

export default function Charts() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h4 className="font-medium mb-2">Movimientos (ejemplo)</h4>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <LineChart data={sample}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#0b5fff" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
