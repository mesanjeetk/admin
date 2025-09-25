import React from 'react';
import { DollarSign, Users, ShoppingBag, TrendingUp, Truck } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import BarGraph from '../components/BarGraph';
import LineGraph from '../components/LineGraph';
import PieGraph from '../components/PieGraph';
import Card from '../components/Card';
import { generateSalesData, generateCategoryData } from '../utils/demoData';

const Dashboard: React.FC = () => {
  const salesData = generateSalesData();
  const categoryData = generateCategoryData();
  
  const recentOrdersData = [
    { id: '#ORD-5543', customer: 'John Doe', date: '2023-06-01', total: '$129.99', status: 'Delivered' },
    { id: '#ORD-5542', customer: 'Jane Smith', date: '2023-06-01', total: '$79.99', status: 'Processing' },
    { id: '#ORD-5541', customer: 'Robert Johnson', date: '2023-05-31', total: '$249.99', status: 'Shipped' },
    { id: '#ORD-5540', customer: 'Emily Davis', date: '2023-05-31', total: '$59.99', status: 'Pending' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-pixel text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to your RetroMart admin dashboard</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <SummaryCard 
          title="Total Revenue"
          value="$24,509.00"
          trend={{ value: 12.5, isPositive: true }}
          icon={<DollarSign size={24} />}
          color="primary"
        />
        <SummaryCard 
          title="Active Customers"
          value="1,293"
          trend={{ value: 8.1, isPositive: true }}
          icon={<Users size={24} />}
          color="secondary"
        />
        <SummaryCard 
          title="New Orders"
          value="89"
          trend={{ value: 4.3, isPositive: true }}
          icon={<ShoppingBag size={24} />}
          color="accent"
        />
        <SummaryCard 
          title="Conversion Rate"
          value="3.4%"
          trend={{ value: 0.8, isPositive: false }}
          icon={<TrendingUp size={24} />}
          color="success"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <LineGraph 
          data={salesData} 
          title="Monthly Sales Performance"
          color="#3d8cd8"
        />
        <BarGraph 
          data={categoryData} 
          title="Top Product Categories"
          color="#ff7a11"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <Card title="Recent Orders">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y-2 divide-neutral-200">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase font-retro">Order</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase font-retro">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase font-retro">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase font-retro">Total</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase font-retro">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {recentOrdersData.map((order, index) => (
                    <tr key={index} className="hover:bg-neutral-50">
                      <td className="px-4 py-3 text-sm font-medium text-primary-600">{order.id}</td>
                      <td className="px-4 py-3 text-sm">{order.customer}</td>
                      <td className="px-4 py-3 text-sm">{order.date}</td>
                      <td className="px-4 py-3 text-sm font-medium">{order.total}</td>
                      <td className="px-4 py-3 text-sm">
                        <span 
                          className={`px-2 py-1 text-xs rounded-md font-retro border-2 
                            ${order.status === 'Delivered' ? 'bg-success-100 border-success-300 text-success-800' : ''}
                            ${order.status === 'Shipped' ? 'bg-accent-100 border-accent-300 text-accent-800' : ''}
                            ${order.status === 'Processing' ? 'bg-primary-100 border-primary-300 text-primary-800' : ''}
                            ${order.status === 'Pending' ? 'bg-warning-100 border-warning-300 text-warning-800' : ''}
                          `}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
        <PieGraph 
          data={[
            { name: 'Standard', value: 45 },
            { name: 'Express', value: 30 },
            { name: 'Next Day', value: 25 }
          ]}
          title="Shipping Methods"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card 
          title="Inventory Alerts" 
          className="bg-warning-50"
          footer={
            <div className="flex justify-end">
              <button className="flex items-center text-sm text-primary-600 font-medium hover:text-primary-800">
                View all alerts <Truck className="ml-1" size={16} />
              </button>
            </div>
          }
        >
          <ul className="divide-y-2 divide-neutral-200">
            {[
              { product: 'Retro Gaming Console', sku: 'RGC-001', stock: 3 },
              { product: 'Vintage Headphones', sku: 'VHP-102', stock: 5 },
              { product: 'Classic Controller', sku: 'CCT-045', stock: 2 },
            ].map((item, index) => (
              <li key={index} className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-medium">{item.product}</p>
                  <p className="text-sm text-gray-500">SKU: {item.sku}</p>
                </div>
                <div className="flex items-center">
                  <span className="font-bold text-error-600 mr-2">{item.stock}</span>
                  <span className="px-2 py-1 text-xs bg-error-100 text-error-800 rounded-md border-2 border-error-300 font-retro">
                    Low Stock
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        
        <Card title="Quick Stats">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-retro text-sm text-gray-700">Monthly Goal</span>
                <span className="font-medium text-sm">75%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-md h-5 border-2 border-black">
                <div className="h-full bg-primary-500 rounded-sm shadow-retro-sm" style={{ width: '75%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-retro text-sm text-gray-700">Customer Satisfaction</span>
                <span className="font-medium text-sm">92%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-md h-5 border-2 border-black">
                <div className="h-full bg-success-500 rounded-sm shadow-retro-sm" style={{ width: '92%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-retro text-sm text-gray-700">Inventory Status</span>
                <span className="font-medium text-sm">84%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-md h-5 border-2 border-black">
                <div className="h-full bg-accent-500 rounded-sm shadow-retro-sm" style={{ width: '84%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;