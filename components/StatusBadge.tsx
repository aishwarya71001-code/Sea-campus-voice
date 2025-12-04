import React from 'react';
import { ComplaintStatus } from '../types';
import { CheckCircle2, Clock, AlertCircle, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: ComplaintStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case ComplaintStatus.RESOLVED:
        return 'bg-green-100 text-green-800 border-green-200';
      case ComplaintStatus.IN_PROGRESS:
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case ComplaintStatus.REJECTED:
        return 'bg-red-100 text-red-800 border-red-200';
      case ComplaintStatus.PENDING:
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getIcon = () => {
    switch (status) {
      case ComplaintStatus.RESOLVED:
        return <CheckCircle2 className="w-3 h-3 mr-1" />;
      case ComplaintStatus.IN_PROGRESS:
        return <Clock className="w-3 h-3 mr-1" />;
      case ComplaintStatus.REJECTED:
        return <XCircle className="w-3 h-3 mr-1" />;
      case ComplaintStatus.PENDING:
      default:
        return <AlertCircle className="w-3 h-3 mr-1" />;
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStyle()}`}>
      {getIcon()}
      {status}
    </span>
  );
};

export default StatusBadge;
