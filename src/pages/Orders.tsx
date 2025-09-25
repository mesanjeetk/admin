import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { generateOrders } from '../utils/demoData';

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
  };
  date: string;
  total: number;
  items: number;
  status: OrderStatus;
}

const Orders: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const orders = generateOrders();
  
  const columns = [
    {
      header: 'Order ID',
      accessor: 'id' as keyof Order,
      render: (row: Order) => (
        <span className="font-medium text-primary-600">{row.id}</span>
      ),
    },
    {
      header: 'Customer',
      accessor: 'customer' as keyof Order,
      render: (row: Order) => (
        <div>
          <div className="font-medium">{row.customer.name}</div>
          <div className="text-sm text-neutral-500">{row.customer.email}</div>
        </div>
      ),
    },
    {
      header: 'Date',
      accessor: 'date' as keyof Order,
    },
    {
      header: 'Items',
      accessor: 'items' as keyof Order,
    },
    {
      header: 'Total',
      accessor: 'total' as keyof Order,
      render: (row: Order) => (
        <span className="font-medium">${row.total.toFixed(2)}</span>
      ),
    },
    {
      header: 'Status',
      accessor: 'status' as keyof Order,
      render: (row: Order) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Actions',
      accessor: 'id' as keyof Order,
      render: (row: Order) => (
        <div className="flex space-x-2">
          <button className="text-primary-600 hover:text-primary-800 font-medium">
            View
          </button>
          <button 
            className={`${
              row.status === 'cancelled' || row.status === 'refunded' || row.status === 'delivered'
                ? 'text-neutral-400 cursor-not-allowed'
                : 'text-accent-600 hover:text-accent-800'
            } font-medium`}
            disabled={row.status === 'cancelled' || row.status === 'refunded' || row.status === 'delivered'}
          >
            Update
          </button>
        </div>
      ),
    },
  ];

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-pixel text-gray-900 mb-2">Orders</h1>
          <p className="text-gray-600">View and manage customer orders</p>
        </div>
      </div>

      <Card className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-neutral-500" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" icon={<Filter size={16} />}>
              Filters
            </Button>
            <Button variant="primary">
              Export
            </Button>
          </div>
        </div>
      </Card>

      <DataTable
        data={filteredOrders}
        columns={columns}
      />
    </div>
  );
};

export default Orders;