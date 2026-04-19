import React from 'react';

interface BaseLoginFormProps {
  title: string;
  subtitle?: string;
  onSubmit: (e: React.FormEvent) => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const BaseLoginForm: React.FC<BaseLoginFormProps> = ({ 
  title, 
  subtitle, 
  onSubmit, 
  children, 
  footer 
}) => {
  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">{title}</h2>
        {subtitle && <p className="mt-2 text-sm text-gray-600">{subtitle}</p>}
      </div>
      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        {children}
      </form>
      {footer && <div className="mt-4 text-center">{footer}</div>}
    </div>
  );
};
