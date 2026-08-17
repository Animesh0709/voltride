import React from 'react';
import SectionHeader from '../components/common/SectionHeader';
import StatusBadge from '../components/common/StatusBadge';
import { evidence } from '../data/projectData';

const validationSteps = [
  { name: "Real-world Wh/km consumption", owner: "Engineering", status: "DATAGAP" },
  { name: "2027 firm battery pack costs", owner: "Procurement / RFQ", status: "DATAGAP" },
  { name: "Thermal propagation (AIS-156) survival", owner: "Engineering / Compliance", status: "DATAGAP" },
  { name: "Tier-2 customer willingness-to-pay", owner: "Market Research", status: "DATAGAP" },
];

export default function Validation() {
  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Validation Roadmap" subtitle="Open questions that must be closed before a production commitment." />

      <div className="bg-white border border-[#D9D8D2] overflow-x-auto mb-10">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-[#D9D8D2] bg-[#F5F4F0] text-left">
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Item to Prove</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Owner</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Status</th>
            </tr>
          </thead>
          <tbody>
            {validationSteps.map((v, i) => (
              <tr key={i} className="border-b border-[#D9D8D2] last:border-0">
                <td className="p-4 font-medium text-[#18201D]">{v.name}</td>
                <td className="p-4 text-[#66706B]">{v.owner}</td>
                <td className="p-4"><StatusBadge type={v.status}>{v.status}</StatusBadge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-l-4 border-[#174A3A] bg-white max-w-2xl">
        <p className="text-sm text-[#66706B] uppercase tracking-wider font-semibold mb-1">Prerequisite for Decision</p>
        <p className="text-[#18201D]">{evidence.prove.length} open items must be resolved via prototype testing before proceeding to a production commitment.</p>
      </div>
    </div>
  );
}
