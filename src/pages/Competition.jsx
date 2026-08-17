import React from 'react';
import SectionHeader from '../components/common/SectionHeader';
import StatusBadge from '../components/common/StatusBadge';

export default function Competition() {
  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Competitive Landscape" subtitle="Positioning based on ex-showroom targets and practical vs. tech orientation." />

      <div className="bg-white border border-[#D9D8D2] p-8 relative h-[500px] flex flex-col mt-8">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] uppercase tracking-widest text-[#66706B] font-bold">
          Premium Price →
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-[#66706B] font-bold">
          Practical / Value  ←  →  Technology / Performance
        </div>

        <div className="absolute inset-x-12 inset-y-12 border-l border-b border-[#D9D8D2] pointer-events-none">
          <div className="absolute top-1/2 w-full border-t border-dashed border-gray-200"></div>
          <div className="absolute left-1/2 h-full border-l border-dashed border-gray-200"></div>

          {/* Whitespace */}
          <div className="absolute bottom-[25%] left-[10%] w-[35%] h-[25%] bg-[#174A3A]/5 border border-[#174A3A]/20 flex flex-col items-center justify-center text-center p-2">
            <span className="text-[10px] font-bold text-[#174A3A] uppercase">Hypothesized Whitespace</span>
            <span className="text-[9px] text-[#174A3A]/70 mt-1">≥120km real-world<br/>₹98K–₹1.05L target</span>
            <div className="mt-2"><StatusBadge type="HYPOTHESIS">Requires Validation</StatusBadge></div>
          </div>

          {/* Plotting */}
          <div className="absolute left-[80%] bottom-[85%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute left-4 top-0 whitespace-nowrap text-xs text-[#18201D]">Ather 450X (~₹1.52L)</span>
          </div>
          <div className="absolute left-[70%] bottom-[75%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute right-4 top-0 whitespace-nowrap text-xs text-[#18201D]">Ather 450S (~₹1.36L)</span>
          </div>
          <div className="absolute left-[85%] bottom-[80%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute left-4 top-0 whitespace-nowrap text-xs text-[#18201D]">Vida V1 Pro (~₹1.49L)</span>
          </div>
          <div className="absolute left-[65%] bottom-[45%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute left-4 -top-2 whitespace-nowrap text-xs text-[#18201D]">Ola S1 X+ (~₹1.02L)</span>
          </div>
          <div className="absolute left-[30%] bottom-[48%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute right-4 -top-2 whitespace-nowrap text-xs text-[#18201D]">TVS iQube 3.1 (~₹1.05L)</span>
          </div>
          <div className="absolute left-[40%] bottom-[42%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute left-4 top-0 whitespace-nowrap text-xs text-[#18201D]">Bajaj Chetak 3001 (₹99k)</span>
          </div>
          <div className="absolute left-[25%] bottom-[35%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute right-4 top-0 whitespace-nowrap text-xs text-[#18201D]">TVS iQube 2.2 (~₹95k)</span>
          </div>
          <div className="absolute left-[35%] bottom-[30%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute left-4 top-0 whitespace-nowrap text-xs text-[#18201D]">Bajaj Chetak C25 (₹91k)</span>
          </div>
          <div className="absolute left-[20%] bottom-[10%] w-3 h-3 rounded-full bg-[#18201D] -ml-1.5 -mb-1.5">
            <span className="absolute right-4 top-0 whitespace-nowrap text-xs text-[#18201D]">Ola S1 X (~₹70k)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
