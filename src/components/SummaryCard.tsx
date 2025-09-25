import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'primary' | 'secondary' | 'accent' | 'success';
}

const SummaryCard: React.FC<SummaryCardProps> = ({ 
  title, 
  value, 
  icon, 
  trend, 
  color = 'primary' 
}) => {
  const colorClasses = {
    primary: 'bg-primary-100 border-primary-500',
    secondary: 'bg-secondary-100 border-secondary-500',
    accent: 'bg-accent-100 border-accent-500',
    success: 'bg-success-100 border-success-500',
  };

  const iconColorClasses = {
    primary: 'text-primary-600 bg-primary-200',
    secondary: 'text-secondary-600 bg-secondary-200',
    accent: 'text-accent-600 bg-accent-200',
    success: 'text-success-600 bg-success-200',
  };

  return (
    <div className={`border-3 border-black rounded-lg p-6 shadow-retro transition-all hover:shadow-retro-lg ${colorClasses[color]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-neutral-600 font-medium mb-1 font-retro">
            {title}
          </p>
          <h3 className="text-2xl font-bold tracking-tight text-gray-900">
            {value}
          </h3>
          
          {trend && (
            <div className="mt-2 flex items-center text-sm">
              <span className={trend.isPositive ? 'text-success-600' : 'text-error-600'}>
                {trend.isPositive ? '+' : ''}{trend.value}%
              </span>
              <span className="text-neutral-600 ml-1">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-lg ${iconColorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;