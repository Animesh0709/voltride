import React from 'react';

export default function StatusBadge({ type, children }) {
  const styles = {
    TARGET: "bg-gray-100 border-gray-300 text-gray-600",
    HYPOTHESIS: "bg-yellow-50 border-yellow-200 text-yellow-700",
    VALIDATED: "bg-green-50 border-green-200 text-green-700",
    DATAGAP: "bg-red-50 border-red-200 text-red-700",
    ESTIMATE: "bg-slate-50 border-slate-200 text-slate-600",
    PROPOSED: "bg-[#F5F4F0] border-[#B58A4A] text-[#B58A4A]",
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-sm border text-[10px] uppercase tracking-wider font-semibold ${styles[type] || styles.TARGET}`}>
      {children}
    </span>
  );
}
