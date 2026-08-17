import React from 'react';
import { CheckCircle2, ArrowRight, AlertTriangle } from 'lucide-react';

export default function Decision() {
  return (
    <div className="animate-in fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-light text-[#18201D] tracking-tight mb-4">THE DECISION</h1>
        <div className="inline-block bg-[#174A3A] text-white px-6 py-3 shadow-md">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Recommendation</p>
          <p className="text-lg">Proceed to controlled prototype validation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border-t-4 border-[#2F6B4F] p-6 shadow-sm">
          <h3 className="text-lg font-medium text-[#18201D] mb-4">GO IF</h3>
          <ul className="space-y-3 text-sm text-[#66706B]">
            <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[#2F6B4F] shrink-0 mt-0.5"/> ≥120 km target demonstrated</li>
            <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[#2F6B4F] shrink-0 mt-0.5"/> Cost target achievable</li>
            <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[#2F6B4F] shrink-0 mt-0.5"/> Thermal performance acceptable</li>
            <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[#2F6B4F] shrink-0 mt-0.5"/> Regulatory requirements satisfied</li>
          </ul>
        </div>
        <div className="bg-white border-t-4 border-[#B7791F] p-6 shadow-sm">
          <h3 className="text-lg font-medium text-[#18201D] mb-4">PIVOT IF</h3>
          <ul className="space-y-3 text-sm text-[#66706B]">
            <li className="flex items-start"><ArrowRight className="w-4 h-4 mr-2 text-[#B7791F] shrink-0 mt-0.5"/> Range requires excessive battery</li>
            <li className="flex items-start"><ArrowRight className="w-4 h-4 mr-2 text-[#B7791F] shrink-0 mt-0.5"/> Cost exceeds target</li>
            <li className="flex items-start"><ArrowRight className="w-4 h-4 mr-2 text-[#B7791F] shrink-0 mt-0.5"/> Weight becomes impractical</li>
            <li className="flex items-start"><ArrowRight className="w-4 h-4 mr-2 text-[#B7791F] shrink-0 mt-0.5"/> WTP is weak</li>
          </ul>
        </div>
        <div className="bg-white border-t-4 border-[#A9473F] p-6 shadow-sm">
          <h3 className="text-lg font-medium text-[#18201D] mb-4">STOP IF</h3>
          <ul className="space-y-3 text-sm text-[#66706B]">
            <li className="flex items-start"><AlertTriangle className="w-4 h-4 mr-2 text-[#A9473F] shrink-0 mt-0.5"/> Engineering feasibility fails</li>
            <li className="flex items-start"><AlertTriangle className="w-4 h-4 mr-2 text-[#A9473F] shrink-0 mt-0.5"/> Economics structurally unattractive</li>
            <li className="flex items-start"><AlertTriangle className="w-4 h-4 mr-2 text-[#A9473F] shrink-0 mt-0.5"/> Regulatory feasibility fails</li>
          </ul>
        </div>
      </div>

      <div className="bg-white border border-[#D9D8D2] p-8 text-center max-w-2xl mx-auto">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#66706B] mb-2">Next Action</h3>
        <p className="text-xl text-[#18201D] font-medium">Validate the product before scaling the investment.</p>
        <p className="text-xs text-[#66706B] mt-4 border-t pt-4">
          Phase 8 consolidates the market, policy, economic, engineering, and product-development findings. The opportunity appears potentially attractive, but the proposed ≥120 km real-world range and associated economics remain hypotheses requiring physical and commercial validation.
        </p>
      </div>
    </div>
  );
}
