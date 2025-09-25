import React, { useState } from 'react';
import { Plus, Filter, Search } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { generateProducts } from '../utils/demoData';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'in-stock' | 'low' | 'out-of-stock';
}

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const products = generateProducts();
  
  const columns = [
    {
      header: 'Product Name',
      accessor: 'name' as keyof Product,
      render: (row: Product) => (
        <div>
          <div className="font-medium">{row.name}</div>
          <div className="text-sm text-neutral-500">ID: {row.id}</div>
        </div>
      ),
    },
    {
      header: 'Category',
      accessor: 'category' as keyof Product,
    },
    {
      header: 'Price',
      accessor: 'price' as keyof Product,
      render: (row: Product) => (
        <div className="font-medium">${row.price.toFixed(2)}</div>
      ),
    },
    {
      header: 'Stock',
      accessor: 'stock' as keyof Product,
    },
    {
      header: 'Status',
      accessor: 'status' as keyof Product,
      render: (row: Product) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Actions',
      accessor: 'id' as keyof Product,
      render: () => (
        <div className="flex space-x-2">
          <button className="text-primary-600 hover:text-primary-800 font-medium">
            Edit
          </button>
          <button className="text-error-600 hover:text-error-800 font-medium">
            Delete
          </button>
        </div>
      ),
    },
  ];

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-pixel text-gray-900 mb-2">Products</h1>
          <p className="text-gray-600">Manage your product inventory</p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />}>
          Add New Product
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
              placeholder="Search products..."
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
        data={filteredProducts}
        columns={columns}
      />
    </div>
  );
};

export default Products;