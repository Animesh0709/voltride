import React from 'react';
import SectionHeader from '../components/common/SectionHeader';
import { topRisks } from '../data/risks';

const riskStyles = {
  CRITICAL: "bg-red-50 border-red-200 text-[#A9473F]",
  HIGH: "bg-orange-50 border-orange-200 text-[#B7791F]",
  MEDIUM: "bg-yellow-50 border-yellow-200 text-yellow-700",
};

export default function Risks() {
  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Top Risks & Mitigations" subtitle="Ranked by severity to the core product thesis." />

      <div className="space-y-4">
        {topRisks.map((r) => (
          <div key={r.id} className="bg-white border border-[#D9D8D2] p-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="md:w-16 shrink-0">
              <span className="text-2xl font-light text-[#B58A4A]">{String(r.id).padStart(2, '0')}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-medium text-[#18201D]">{r.name}</h3>
              <p className="text-sm text-[#66706B] mt-1">{r.mit}</p>
            </div>
            <div className={`shrink-0 px-3 py-1 border text-xs font-bold uppercase tracking-wider ${riskStyles[r.risk]}`}>
              {r.risk}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
