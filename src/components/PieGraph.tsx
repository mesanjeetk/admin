import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface DataPoint {
  name: string;
  value: number;
}

interface PieGraphProps {
  data: DataPoint[];
  title: string;
  colors?: string[];
}

const PieGraph: React.FC<PieGraphProps> = ({ 
  data, 
  title, 
  colors = ['#3d8cd8', '#408c7d', '#ff7a11', '#22c55e', '#f59e0b', '#ef4444'] 
}) => {
  return (
    <div className="border-3 border-black rounded-lg shadow-retro bg-white p-4 h-full">
      <h3 className="font-retro text-lg font-bold mb-4">{title}</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
              label={({
                cx,
                cy,
                midAngle,
                innerRadius,
                outerRadius,
                value,
                index
              }) => {
                const RADIAN = Math.PI / 180;
                const radius = 25 + innerRadius + (outerRadius - innerRadius);
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    fill="#000000"
                    textAnchor={x > cx ? 'start' : 'end'}
                    dominantBaseline="central"
                    fontFamily="VT323"
                    fontSize="14"
                    fontWeight="bold"
                  >
                    {data[index].name} ({value})
                  </text>
                );
              }}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} stroke="black" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '3px solid #000',
                borderRadius: '4px',
                padding: '8px',
                fontFamily: 'VT323',
                fontSize: '14px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PieGraph;