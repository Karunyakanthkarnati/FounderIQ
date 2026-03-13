'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Users } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

export default function CustomerSegmentsChart({ report }) {
  // Try to extract customer segments from the report
  const segments = report?.customer_segments || report?.ideal_customer?.segments || [];

  if (!segments.length) return null;

  const data = segments.map((seg, i) => ({
    name: typeof seg === 'string' ? seg : (seg.name || seg.segment || `Segment ${i + 1}`),
    value: typeof seg === 'string' ? Math.round(100 / segments.length) : (seg.percentage || seg.share || Math.round(100 / segments.length)),
  }));

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-1">
        <Users className="w-5 h-5 text-indigo-400" />
        <h2 className="section-title !mb-0">Customer Segments</h2>
      </div>
      <p className="section-subtitle">Target user segments distribution</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f9fafb' }}
                formatter={(v) => [`${v}%`, 'Share']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col justify-center space-y-3">
          {data.map((seg, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              <span className="text-sm text-gray-300 flex-1">{seg.name}</span>
              <span className="text-sm font-semibold text-white">{seg.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
