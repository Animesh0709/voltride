import React from 'react';
import SectionHeader from '../components/common/SectionHeader';
import StatusBadge from '../components/common/StatusBadge';
import { productSpecs } from '../data/concepts';

export default function Product() {
  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Product Concept" subtitle="Consolidated spec sheet for the proposed value-oriented scooter." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {productSpecs.map((spec, i) => (
          <div key={i} className="bg-white border border-[#D9D8D2] p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#66706B] mb-1">{spec.label}</p>
              <p className="text-lg text-[#18201D] font-medium">{spec.val}</p>
            </div>
            <StatusBadge type={spec.status}>{spec.status}</StatusBadge>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 border-l-4 border-[#B58A4A] bg-white">
        <p className="text-sm text-[#66706B]">
          Specs marked <strong>PROPOSED</strong> or <strong>HYPOTHESIS</strong> depend on outcomes from Engineering validation and battery BOM RFQs before they can be locked.
        </p>
      </div>
    </div>
  );
}
