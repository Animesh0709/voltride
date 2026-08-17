import React from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import StatusBadge from '../components/common/StatusBadge';
import { kpis, evidence } from '../data/projectData';

export default function Overview() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-12">
        <p className="text-[#B58A4A] text-xs font-bold uppercase tracking-widest mb-4">Electric Two-Wheeler Product Opportunity</p>
        <h1 className="text-4xl md:text-5xl text-[#18201D] font-light leading-tight max-w-4xl">
          Can a value-oriented electric scooter deliver ≥120 km of real-world range without breaking the ₹1 lakh price barrier?
        </h1>
        <div className="mt-8 p-4 border-l-4 border-[#174A3A] bg-white max-w-2xl">
          <p className="text-sm text-[#66706B] uppercase tracking-wider font-semibold mb-1">Current Recommendation</p>
          <p className="text-lg text-[#18201D]">Proceed to controlled prototype validation — not production commitment.</p>
        </div>
      </div>

      <div className="flex flex-wrap border-y border-[#D9D8D2] bg-white">
        {kpis.map((kpi, i) => (
          <div key={i} className="flex-1 min-w-[160px] p-4 border-r border-[#D9D8D2] last:border-r-0">
            <p className="text-[10px] text-[#66706B] font-bold uppercase tracking-widest mb-2">{kpi.label}</p>
            <p className="text-xl text-[#18201D] font-medium mb-3">{kpi.value}</p>
            <StatusBadge type={kpi.status}>{kpi.status}</StatusBadge>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div className="bg-white p-6 border-t-4 border-[#2F6B4F] shadow-sm">
          <h3 className="text-sm font-bold text-[#18201D] uppercase tracking-wider mb-4">What We Know</h3>
          <ul className="space-y-3 text-sm text-[#66706B]">
            {evidence.know.map((item, i) => (
              <li key={i} className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[#2F6B4F] shrink-0 mt-0.5"/> {item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 border-t-4 border-[#B58A4A] shadow-sm">
          <h3 className="text-sm font-bold text-[#18201D] uppercase tracking-wider mb-4">What We Believe</h3>
          <ul className="space-y-3 text-sm text-[#66706B]">
            {evidence.believe.map((item, i) => (
              <li key={i} className="flex items-start"><Info className="w-4 h-4 mr-2 text-[#B58A4A] shrink-0 mt-0.5"/> {item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 border-t-4 border-[#B7791F] shadow-sm">
          <h3 className="text-sm font-bold text-[#18201D] uppercase tracking-wider mb-4">What We Need To Prove</h3>
          <ul className="space-y-3 text-sm text-[#66706B]">
            {evidence.prove.map((item, i) => (
              <li key={i} className="flex items-start"><AlertTriangle className="w-4 h-4 mr-2 text-[#B7791F] shrink-0 mt-0.5"/> {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
