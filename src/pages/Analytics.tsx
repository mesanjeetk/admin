import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import Card from '../components/Card';
import LineGraph from '../components/LineGraph';
import BarGraph from '../components/BarGraph';
import PieGraph from '../components/PieGraph';
import { generateSalesData, generateTrafficData } from '../utils/demoData';

const Analytics: React.FC = () => {
  const [dateRange, setDateRange] = useState('last30');
  
  const salesData = generateSalesData();
  const trafficData = generateTrafficData();
  
  const deviceData = [
    { name: 'Desktop', value: 52 },
    { name: 'Mobile', value: 38 },
    { name: 'Tablet', value: 10 }
  ];
  
  const ageData = [
    { name: '18-24', value: 15 },
    { name: '25-34', value: 35 },
    { name: '35-44', value: 25 },
    { name: '45-54', value: 15 },
    { name: '55+', value: 10 }
  ];
  
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-pixel text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">View detailed performance metrics</p>
      </div>
      
      <Card className="mb-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h2 className="text-lg font-medium">Performance Overview</h2>
            <p className="text-sm text-gray-600">Track key metrics and trends</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Calendar size={20} className="text-gray-500" />
            <select
              className="border-2 border-black rounded-md shadow-retro-sm p-2 font-retro bg-white"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="last7">Last 7 Days</option>
              <option value="last30">Last 30 Days</option>
              <option value="last90">Last 90 Days</option>
              <option value="ytd">Year to Date</option>
            </select>
          </div>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <LineGraph 
          data={salesData} 
          title="Revenue Trends"
          color="#3d8cd8"
        />
        <LineGraph 
          data={trafficData} 
          title="Website Traffic"
          color="#408c7d"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card title="Sales by Channel">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { name: 'Direct Website', value: 45, percentage: 45, color: '#3d8cd8' },
              { name: 'Marketplace', value: 30, percentage: 30, color: '#408c7d' },
              { name: 'Social Media', value: 15, percentage: 15, color: '#ff7a11' },
              { name: 'Affiliates', value: 10, percentage: 10, color: '#22c55e' },
            ].map((channel, index) => (
              <div key={index} className="p-4 border-2 border-black bg-white rounded-lg shadow-retro-sm">
                <h3 className="font-retro text-lg font-bold mb-1">{channel.name}</h3>
                <p className="text-2xl font-bold">{channel.value}%</p>
                
                <div className="mt-2 w-full bg-neutral-200 rounded-md h-4 border-2 border-black">
                  <div 
                    className="h-full rounded-sm" 
                    style={{ 
                      width: `${channel.percentage}%`, 
                      backgroundColor: channel.color 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        
        <Card title="Conversion Funnel">
          <div className="space-y-4">
            {[
              { name: 'Visitors', value: 12540, percentage: 100, color: 'border-primary-500 bg-primary-500' },
              { name: 'Product Views', value: 7520, percentage: 60, color: 'border-primary-400 bg-primary-400' },
              { name: 'Add to Cart', value: 3135, percentage: 25, color: 'border-primary-300 bg-primary-300' },
              { name: 'Checkout', value: 1880, percentage: 15, color: 'border-primary-200 bg-primary-200' },
              { name: 'Purchases', value: 1250, percentage: 10, color: 'border-primary-100 bg-primary-100' },
            ].map((stage, index) => (
              <div key={index} className="relative">
                <div className="flex justify-between mb-1">
                  <span className="font-retro text-sm">{stage.name}</span>
                  <span className="text-sm font-bold">{stage.value.toLocaleString()}</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-md h-6 border-2 border-black overflow-hidden">
                  <div 
                    className={`h-full ${stage.color} transition-all duration-1000`} 
                    style={{ width: `${stage.percentage}%` }}
                  ></div>
                </div>
                <span className="absolute right-2 top-7 text-xs text-white font-bold">
                  {stage.percentage}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <PieGraph 
          data={deviceData} 
          title="Traffic by Device"
          colors={['#3d8cd8', '#ff7a11', '#408c7d']}
        />
        
        <BarGraph 
          data={ageData}
          title="Customer Age Demographics"
          color="#22c55e"
        />
        
        <Card title="Top Performing Products">
          <ul className="divide-y-2 divide-neutral-200">
            {[
              { name: 'Retro Gaming Console', sales: 258, revenue: '$38,700' },
              { name: 'Wireless Earbuds', sales: 187, revenue: '$13,090' },
              { name: 'Vintage Camera', sales: 142, revenue: '$21,300' },
              { name: 'Smart Watch', sales: 128, revenue: '$15,360' },
              { name: 'Bluetooth Speaker', sales: 93, revenue: '$6,510' },
            ].map((product, index) => (
              <li key={index} className="py-3">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.sales} units</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{product.revenue}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;