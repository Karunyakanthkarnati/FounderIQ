'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function StartupScoreGauge({ score }) {
  const s = score || 0;
  const pct = (s / 10) * 100;
  const data = [
    { name: 'Score', value: pct },
    { name: 'Remaining', value: 100 - pct },
  ];

  const color = s >= 7.5 ? '#10b981' : s >= 5 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative w-48 h-48">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={color} />
            <Cell fill="rgba(255,255,255,0.05)" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black text-white">{s.toFixed(1)}</span>
        <span className="text-xs text-gray-500">/ 10</span>
      </div>
    </div>
  );
}
