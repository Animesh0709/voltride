import React from 'react';
import SectionHeader from '../components/common/SectionHeader';
import StatusBadge from '../components/common/StatusBadge';
import { customerSegments } from '../data/customerSegments';

export default function Customer() {
  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Customer Segments" subtitle="Segment definitions, daily distance profile, and validation status." />

      <div className="bg-white border border-[#D9D8D2] overflow-x-auto">
        <table className="w-full text-sm min-w-[800px]">
          <thead>
            <tr className="border-b border-[#D9D8D2] bg-[#F5F4F0] text-left">
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">ID</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Segment</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Daily Distance</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Core Need</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Price Sensitivity</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Range Requirement</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-[#66706B]">Status</th>
            </tr>
          </thead>
          <tbody>
            {customerSegments.map((seg) => (
              <tr key={seg.id} className="border-b border-[#D9D8D2] last:border-0">
                <td className="p-4 text-[#B58A4A] font-bold">{seg.id}</td>
                <td className="p-4 font-medium text-[#18201D]">{seg.name}</td>
                <td className="p-4 text-[#66706B]">{seg.dist}</td>
                <td className="p-4 text-[#66706B]">{seg.need}</td>
                <td className="p-4 text-[#66706B]">{seg.price}</td>
                <td className="p-4 text-[#66706B]">{seg.range}</td>
                <td className="p-4"><StatusBadge type={seg.status}>{seg.status}</StatusBadge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 bg-[#174A3A] text-white p-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-2">Primary Target</p>
        <p className="text-lg">The High-Mileage Commuter segment anchors the ≥120 km real-world range proposition and TCO payback case.</p>
      </div>
    </div>
  );
}
