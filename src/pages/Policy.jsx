import React from 'react';
import SectionHeader from '../components/common/SectionHeader';
import StatusBadge from '../components/common/StatusBadge';

const policyItems = [
  { name: "PM E-DRIVE Subsidy", desc: "Central upfront purchase subsidy assumed at ₹5,000/unit", status: "HYPOTHESIS" },
  { name: "State EV Policies", desc: "Road tax and registration waivers anchor price parity with ICE", status: "VALIDATED" },
  { name: "AIS-156 Compliance", desc: "Battery/BMS thermal propagation safety standard, mandatory for sale", status: "TARGET" },
  { name: "2027 Subsidy Continuity", desc: "Risk that central subsidy support is reduced or withdrawn", status: "DATAGAP" },
];

export default function Policy() {
  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Policy & Regulatory Landscape" subtitle="Subsidy dependencies and compliance requirements shaping the price target." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {policyItems.map((item, i) => (
          <div key={i} className="bg-white border border-[#D9D8D2] p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-sm font-bold text-[#18201D] uppercase tracking-wider">{item.name}</h3>
              <StatusBadge type={item.status}>{item.status}</StatusBadge>
            </div>
            <p className="text-sm text-[#66706B]">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-[#FEE2E2] border border-[#FCA5A5] text-[#A9473F] text-sm">
        <strong>Note:</strong> The base case economics assume a ₹5,000 central subsidy per unit. See the Economics page for the zero-subsidy downside case.
      </div>
    </div>
  );
}
