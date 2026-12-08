import React from 'react';

export function Badge({ children, variant = 'default', size = 'sm', className = '' }) {
  const base = "inline-flex items-center font-medium rounded-full transition-colors";
  
  const sizeClasses = {
    xs: "px-2 py-0.5 text-[11px]",
    sm: "px-2.5 py-1 text-xs",
    md: "px-3 py-1.5 text-xs font-semibold",
  };

  const variants = {
    default: "bg-slate-100 text-slate-700 border border-slate-200",
    primary: "bg-blue-50 text-blue-700 border border-blue-200",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border border-amber-200",
    danger: "bg-rose-50 text-rose-700 border border-rose-200",
    purple: "bg-purple-50 text-purple-700 border border-purple-200",
    indigo: "bg-indigo-50 text-indigo-700 border border-indigo-200",
    high: "bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold",
    potential: "bg-amber-100 text-amber-800 border border-amber-300 font-semibold",
    low: "bg-slate-100 text-slate-600 border border-slate-300",
  };

  return (
    <span className={`${base} ${sizeClasses[size]} ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  let variant = 'default';
  
  switch (status) {
    case 'Active Partner':
    case 'Closed Won':
    case 'Completed':
    case 'Active':
    case 'High Interest':
    case 'High-Priority':
      variant = 'success';
      break;
    case 'In Discussion':
    case 'Evaluating Proposal':
    case 'Technically Interested':
    case 'Commercially Interested':
    case 'Contract Negotiation':
    case 'Potential':
      variant = 'warning';
      break;
    case 'Contacted':
    case 'Meeting Scheduled':
    case 'Follow-up Sent':
    case 'Discussion Started':
      variant = 'primary';
      break;
    case 'Not Contacted':
    case 'Pending':
    case 'Prospect':
    case 'Low-Priority':
      variant = 'default';
      break;
    case 'Declined':
    case 'Closed Lost':
    case 'Do Not Contact':
    case 'Cancelled':
    case 'Not Interested':
      variant = 'danger';
      break;
    default:
      variant = 'default';
  }

  return <Badge variant={variant}>{status}</Badge>;
}
