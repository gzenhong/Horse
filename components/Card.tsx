
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, title, icon, className = "" }) => {
  return (
    <div className={`bg-white rounded-3xl p-6 shadow-sm border border-slate-100 ${className}`}>
      {(title || icon) && (
        <div className="flex items-center gap-3 mb-4">
          {icon && <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">{icon}</div>}
          {title && <h3 className="text-xl font-bold text-slate-800">{title}</h3>}
        </div>
      )}
      {children}
    </div>
  );
};
