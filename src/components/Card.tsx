import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  footer?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, title, className = '', footer }) => {
  return (
    <div className={`bg-white border-3 border-black rounded-lg shadow-retro overflow-hidden ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b-3 border-black bg-neutral-100">
          <h3 className="font-retro text-lg font-bold">{title}</h3>
        </div>
      )}
      <div className="p-6">{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t-2 border-neutral-200 bg-neutral-50">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;