import { faker } from '@faker-js/faker';
import { format } from 'date-fns';

// Generate consistent sales data for the dashboard
export const generateSalesData = () => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  // Create a predictable pattern with some randomness
  return months.map((month, index) => {
    // Base value with seasonal trend
    const base = 1000 + (index % 12) * 200;
    // Random fluctuation
    const randomFactor = Math.floor(Math.random() * 300);
    // Summer peak
    const seasonalFactor = index >= 5 && index <= 7 ? 500 : 0;
    // Holiday season peak
    const holidayFactor = index >= 10 ? 800 : 0;
    
    return {
      name: month,
      value: base + randomFactor + seasonalFactor + holidayFactor
    };
  });
};

// Generate category data
export const generateCategoryData = () => {
  return [
    { name: 'Electronics', value: 4200 },
    { name: 'Clothing', value: 3800 },
    { name: 'Home Goods', value: 2900 },
    { name: 'Sports', value: 2100 },
    { name: 'Books', value: 1800 },
    { name: 'Toys', value: 1400 }
  ];
};

// Generate traffic data
export const generateTrafficData = () => {
  const days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return format(date, 'd MMM');
  });
  
  return days.map((day, index) => {
    // Base traffic with weekly pattern (weekends have higher traffic)
    const dayOfWeek = index % 7;
    const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
    const base = isWeekend ? 1200 : 800;
    
    // Random fluctuation
    const randomFactor = Math.floor(Math.random() * 300);
    
    // Special event spike on random days
    const specialEvent = index === 10 || index === 20 ? 500 : 0;
    
    return {
      name: day,
      value: base + randomFactor + specialEvent
    };
  });
};

// Generate products
export const generateProducts = (count = 50) => {
  faker.seed(123); // Ensure consistent data between renders
  
  return Array.from({ length: count }, (_, i) => {
    const stock = faker.number.int({ min: 0, max: 100 });
    let status: 'in-stock' | 'low' | 'out-of-stock';
    
    if (stock === 0) {
      status = 'out-of-stock';
    } else if (stock <= 10) {
      status = 'low';
    } else {
      status = 'in-stock';
    }
    
    return {
      id: `PRD-${1000 + i}`,
      name: faker.commerce.productName(),
      category: faker.commerce.department(),
      price: parseFloat(faker.commerce.price({ min: 10, max: 500 })),
      stock,
      status
    };
  });
};

// Generate orders
export const generateOrders = (count = 50) => {
  faker.seed(456); // Ensure consistent data between renders
  
  const statuses: Array<'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'> = [
    'pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'
  ];
  
  return Array.from({ length: count }, (_, i) => {
    const items = faker.number.int({ min: 1, max: 5 });
    const pricePerItem = parseFloat(faker.commerce.price({ min: 20, max: 200 }));
    
    return {
      id: `ORD-${10000 + i}`,
      customer: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
      },
      date: faker.date.recent({ days: 30 }).toISOString().split('T')[0],
      total: +(items * pricePerItem).toFixed(2),
      items,
      status: statuses[faker.number.int({ min: 0, max: 5 })]
    };
  });
};

// Generate customers
export const generateCustomers = (count = 50) => {
  faker.seed(789); // Ensure consistent data between renders
  
  return Array.from({ length: count }, (_, i) => {
    const orders = faker.number.int({ min: 0, max: 15 });
    const averageOrderValue = parseFloat(faker.commerce.price({ min: 50, max: 200 }));
    
    return {
      id: `CUST-${1000 + i}`,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      orders,
      totalSpent: +(orders * averageOrderValue).toFixed(2),
      lastOrder: orders > 0 ? faker.date.recent({ days: 60 }).toISOString().split('T')[0] : 'Never',
      status: orders > 0 ? 'active' : 'inactive'
    };
  });
};

// Generate inventory
export const generateInventory = (count = 50) => {
  faker.seed(101112); // Ensure consistent data between renders
  
  return Array.from({ length: count }, (_, i) => {
    const stockLevel = faker.number.int({ min: 0, max: 100 });
    const reorderLevel = faker.number.int({ min: 5, max: 15 });
    
    let status: 'in-stock' | 'low' | 'out-of-stock';
    if (stockLevel === 0) {
      status = 'out-of-stock';
    } else if (stockLevel <= reorderLevel) {
      status = 'low';
    } else {
      status = 'in-stock';
    }
    
    return {
      id: `INV-${1000 + i}`,
      name: faker.commerce.productName(),
      sku: `SKU-${faker.string.alphanumeric(6).toUpperCase()}`,
      category: faker.commerce.department(),
      stockLevel,
      reorderLevel,
      status,
      lastUpdated: faker.date.recent({ days: 30 }).toISOString().split('T')[0]
    };
  });
};