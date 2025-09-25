import React, { useState } from 'react';
import { Search, Filter, PlusCircle, AlertTriangle } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { generateInventory } from '../utils/demoData';

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stockLevel: number;
  reorderLevel: number;
  status: 'in-stock' | 'low' | 'out-of-stock';
  lastUpdated: string;
}

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const inventory = generateInventory();

  // Count items with low stock or out of stock
  const alertCount = inventory.filter(item => 
    item.status === 'low' || item.status === 'out-of-stock'
  ).length;
  
  const columns = [
    {
      header: 'Product',
      accessor: 'name' as keyof InventoryItem,
      render: (row: InventoryItem) => (
        <div>
          <div className="font-medium">{row.name}</div>
          <div className="text-sm text-neutral-500">SKU: {row.sku}</div>
        </div>
      ),
    },
    {
      header: 'Category',
      accessor: 'category' as keyof InventoryItem,
    },
    {
      header: 'Stock Level',
      accessor: 'stockLevel' as keyof InventoryItem,
      render: (row: InventoryItem) => (
        <div className="flex items-center">
          <span className="font-medium">{row.stockLevel}</span>
          {row.stockLevel <= row.reorderLevel && (
            <AlertTriangle size={16} className="text-warning-500 ml-2" />
          )}
        </div>
      ),
    },
    {
      header: 'Reorder Level',
      accessor: 'reorderLevel' as keyof InventoryItem,
    },
    {
      header: 'Status',
      accessor: 'status' as keyof InventoryItem,
      render: (row: InventoryItem) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Last Updated',
      accessor: 'lastUpdated' as keyof InventoryItem,
    },
    {
      header: 'Actions',
      accessor: 'id' as keyof InventoryItem,
      render: () => (
        <div className="flex space-x-2">
          <button className="text-primary-600 hover:text-primary-800 font-medium">
            Update
          </button>
          <button className="text-secondary-600 hover:text-secondary-800 font-medium">
            Restock
          </button>
        </div>
      ),
    },
  ];

  const filteredInventory = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-pixel text-gray-900 mb-2">Inventory</h1>
          <p className="text-gray-600">Track and manage your product inventory</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" icon={<AlertTriangle size={16} />} className="bg-warning-50 text-warning-700 border-warning-300">
            Low Stock Alerts ({alertCount})
          </Button>
          <Button variant="primary" icon={<PlusCircle size={16} />}>
            Add Inventory
          </Button>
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
              placeholder="Search inventory..."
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
        data={filteredInventory}
        columns={columns}
      />
    </div>
  );
};

export default Inventory;