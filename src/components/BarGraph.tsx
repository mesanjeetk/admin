import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DataPoint {
  name: string;
  value: number;
  [key: string]: any;
}

interface BarGraphProps {
  data: DataPoint[];
  title: string;
  color?: string;
  dataKey?: string;
  xAxisKey?: string;
}

const BarGraph: React.FC<BarGraphProps> = ({ 
  data, 
  title, 
  color = '#3d8cd8', 
  dataKey = 'value',
  xAxisKey = 'name'
}) => {
  return (
    <div className="border-3 border-black rounded-lg shadow-retro bg-white p-4 h-full">
      <h3 className="font-retro text-lg font-bold mb-4">{title}</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 10,
              left: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e4" />
            <XAxis 
              dataKey={xAxisKey} 
              axisLine={{ stroke: '#000', strokeWidth: 2 }}
              tickLine={{ stroke: '#000' }}
              tick={{ fill: '#000', fontFamily: 'VT323', fontSize: 14 }}
            />
            <YAxis 
              axisLine={{ stroke: '#000', strokeWidth: 2 }}
              tickLine={{ stroke: '#000' }}
              tick={{ fill: '#000', fontFamily: 'VT323', fontSize: 14 }}
            />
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
            <Bar
              dataKey={dataKey}
              fill={color}
              radius={[4, 4, 0, 0]}
              animationDuration={1500}
              barSize={30}
              style={{ filter: 'drop-shadow(3px 3px 0px rgba(0, 0, 0, 0.2))' }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarGraph;