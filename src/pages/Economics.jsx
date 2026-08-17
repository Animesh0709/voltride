import React, { useState } from 'react';
import SectionHeader from '../components/common/SectionHeader';
import StatusBadge from '../components/common/StatusBadge';

export default function Economics() {
  const [scenario, setScenario] = useState('base');

  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Unit Economics & Scenarios" subtitle="Strictly based on Phase 5 outputs. BOM requires RFQ validation." />

      <div className="flex bg-[#F5F4F0] p-1 border border-[#D9D8D2] w-fit mb-8 rounded-sm">
        <button
          onClick={() => setScenario('base')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${scenario === 'base' ? 'bg-white shadow-sm border border-gray-200' : 'text-[#66706B]'}`}
        >
          BASE / POLICY-DEPENDENT CASE
        </button>
        <button
          onClick={() => setScenario('zero')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${scenario === 'zero' ? 'bg-white shadow-sm border border-gray-200 text-[#A9473F]' : 'text-[#66706B]'}`}
        >
          ZERO-SUBSIDY DOWNSIDE CASE
        </button>
      </div>

      {scenario === 'zero' && (
        <div className="mb-6 p-4 bg-[#FEE2E2] border border-[#FCA5A5] text-[#A9473F] text-sm">
          <strong>Note:</strong> Zero-subsidy is a downside scenario risk for 2027, not the officially confirmed base case policy outcome.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-[#D9D8D2] p-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#18201D] mb-6">Unit Margin Estimates (Conceptual)</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-sm text-[#66706B]">Target Ex-showroom</span>
              <span className="font-medium">₹1,00,000</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-sm text-[#66706B]">PM E-DRIVE Subsidy (Assumed)</span>
              <span className={`font-medium ${scenario === 'zero' ? 'text-[#A9473F]' : 'text-[#2F6B4F]'}`}>
                {scenario === 'zero' ? '₹0' : '₹5,000'}
              </span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-sm text-[#66706B]">Battery BOM Cost</span>
              <span className="text-sm italic text-gray-400">Data Gap (Requires RFQ)</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-sm text-[#66706B]">Manufacturing Cost</span>
              <span className="text-sm italic text-gray-400">Data Gap</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm font-bold text-[#18201D]">Gross Margin</span>
              <StatusBadge type="DATAGAP">REQUIRES VALIDATION</StatusBadge>
            </div>
          </div>
        </div>

        <div className="bg-[#174A3A] border border-[#174A3A] p-6 text-white">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/70 mb-6">TCO Advantage (Validated)</h3>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-white/70 mb-1">ICE Running Cost</p>
              <p className="text-2xl font-light">₹2.46 / km</p>
            </div>
            <div>
              <p className="text-sm text-white/70 mb-1">VoltRide Running Cost</p>
              <p className="text-2xl font-light">₹1.48 / km</p>
            </div>
            <div className="pt-4 border-t border-white/20">
              <p className="text-sm text-white/70 mb-1">Net Advantage</p>
              <p className="text-3xl font-medium text-[#B58A4A]">~₹0.98 / km savings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
