import React from 'react';

type StatusType = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded' | 'low' | 'in-stock' | 'out-of-stock';

interface StatusBadgeProps {
  status: StatusType;
  size?: 'sm' | 'md' | 'lg';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getStatusConfig = (status: StatusType) => {
    switch (status) {
      case 'pending':
        return { bg: 'bg-warning-100', text: 'text-warning-700', border: 'border-warning-300', label: 'Pending' };
      case 'processing':
        return { bg: 'bg-primary-100', text: 'text-primary-700', border: 'border-primary-300', label: 'Processing' };
      case 'shipped':
        return { bg: 'bg-accent-100', text: 'text-accent-700', border: 'border-accent-300', label: 'Shipped' };
      case 'delivered':
        return { bg: 'bg-success-100', text: 'text-success-700', border: 'border-success-300', label: 'Delivered' };
      case 'cancelled':
        return { bg: 'bg-error-100', text: 'text-error-700', border: 'border-error-300', label: 'Cancelled' };
      case 'refunded':
        return { bg: 'bg-neutral-100', text: 'text-neutral-700', border: 'border-neutral-300', label: 'Refunded' };
      case 'low':
        return { bg: 'bg-warning-100', text: 'text-warning-700', border: 'border-warning-300', label: 'Low Stock' };
      case 'in-stock':
        return { bg: 'bg-success-100', text: 'text-success-700', border: 'border-success-300', label: 'In Stock' };
      case 'out-of-stock':
        return { bg: 'bg-error-100', text: 'text-error-700', border: 'border-error-300', label: 'Out of Stock' };
      default:
        return { bg: 'bg-neutral-100', text: 'text-neutral-700', border: 'border-neutral-300', label: status };
    }
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1'
  };

  const config = getStatusConfig(status);
  
  return (
    <span className={`inline-flex items-center font-retro border-2 rounded-md ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;