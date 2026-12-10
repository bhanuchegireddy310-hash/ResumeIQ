import React from 'react';
import { useResume } from '../context/ResumeContext';
import { CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';

const TYPE_CONFIG = {
  success: { icon: <CheckCircle size={18} color="#10B981" />, className: 'toast-success' },
  error:   { icon: <XCircle size={18} color="#EF4444" />,     className: 'toast-error' },
  warning: { icon: <AlertCircle size={18} color="#F59E0B" />, className: 'toast-warning' },
  info:    { icon: <Info size={18} color="#4F46E5" />,        className: 'toast-info' },
};

export const Toast = () => {
  const { toast } = useResume();

  if (!toast) return null;

  const config = TYPE_CONFIG[toast.type] || TYPE_CONFIG.success;

  return (
    <div className="toast-container">
      <div className={`toast ${config.className}`}>
        {config.icon}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
