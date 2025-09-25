import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DataPoint {
  name: string;
  value: number;
  [key: string]: any;
}

interface LineGraphProps {
  data: DataPoint[];
  title: string;
  color?: string;
  dataKey?: string;
  xAxisKey?: string;
  showGrid?: boolean;
  animate?: boolean;
}

const LineGraph: React.FC<LineGraphProps> = ({ 
  data, 
  title, 
  color = '#3d8cd8', 
  dataKey = 'value',
  xAxisKey = 'name',
  showGrid = true,
  animate = true
}) => {
  return (
    <div className="border-3 border-black rounded-lg shadow-retro bg-white p-4 h-full">
      <h3 className="font-retro text-lg font-bold mb-4">{title}</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 10,
              left: 10,
              bottom: 5,
            }}
          >
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e4" />}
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
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={3} 
              dot={{ stroke: color, strokeWidth: 2, r: 6, fill: 'white' }}
              activeDot={{ r: 8, stroke: 'black', strokeWidth: 2 }}
              isAnimationActive={animate}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineGraph;