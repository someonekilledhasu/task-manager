import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = [
  'hsl(245, 58%, 51%)',
  'hsl(173, 58%, 39%)',
  'hsl(43, 74%, 56%)',
  'hsl(12, 76%, 61%)',
  'hsl(197, 37%, 24%)',
  'hsl(225, 15%, 70%)',
];

const categoryLabels = {
  development: 'Development',
  design: 'Design',
  marketing: 'Marketing',
  operations: 'Operations',
  personal: 'Personal',
  other: 'Other',
};

export default function CategoryBreakdown({ tasks }) {
  const data = Object.entries(
    tasks.reduce((acc, t) => {
      const cat = t.category || 'other';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name: categoryLabels[name] || name, value }));

  if (data.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="font-semibold mb-4">By Category</h2>
        <p className="text-sm text-muted-foreground text-center py-8">No data yet</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <h2 className="font-semibold mb-4">By Category</h2>
      <div className="flex items-center gap-4">
        <div className="w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={30} outerRadius={55} paddingAngle={3} dataKey="value">
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2">
          {data.map((item, i) => (
            <div key={item.name} className="flex items-center gap-2 text-sm">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
              <span className="text-muted-foreground flex-1">{item.name}</span>
              <span className="font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}