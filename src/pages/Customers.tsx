import React, { useState } from 'react';
import { Search, Filter, UserPlus } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import { generateCustomers } from '../utils/demoData';

interface Customer {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  lastOrder: string;
  status: 'active' | 'inactive';
}

const Customers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const customers = generateCustomers();

  const columns = [
    {
      header: 'Customer',
      accessor: 'name' as keyof Customer,
      render: (row: Customer) => (
        <div>
          <div className="font-medium">{row.name}</div>
          <div className="text-sm text-neutral-500">{row.email}</div>
        </div>
      ),
    },
    {
      header: 'Orders',
      accessor: 'orders' as keyof Customer,
    },
    {
      header: 'Total Spent',
      accessor: 'totalSpent' as keyof Customer,
      render: (row: Customer) => (
        <span className="font-medium">${row.totalSpent.toFixed(2)}</span>
      ),
    },
    {
      header: 'Last Order',
      accessor: 'lastOrder' as keyof Customer,
    },
    {
      header: 'Status',
      accessor: 'status' as keyof Customer,
      render: (row: Customer) => (
        <span 
          className={`px-2 py-1 text-xs rounded-md font-retro border-2 
            ${row.status === 'active' 
              ? 'bg-success-100 border-success-300 text-success-800' 
              : 'bg-neutral-100 border-neutral-300 text-neutral-800'
            }`}
        >
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: 'id' as keyof Customer,
      render: () => (
        <div className="flex space-x-2">
          <button className="text-primary-600 hover:text-primary-800 font-medium">
            View
          </button>
          <button className="text-secondary-600 hover:text-secondary-800 font-medium">
            Edit
          </button>
        </div>
      ),
    },
  ];

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-pixel text-gray-900 mb-2">Customers</h1>
          <p className="text-gray-600">Manage your customer accounts</p>
        </div>
        <Button variant="primary" icon={<UserPlus size={16} />}>
          Add New Customer
        </Button>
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
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" icon={<Filter size={16} />}>
            Filters
          </Button>
        </div>
      </Card>

      <DataTable
        data={filteredCustomers}
        columns={columns}
      />
    </div>
  );
};

export default Customers;