import React from 'react';
import SectionHeader from '../components/common/SectionHeader';
import { ArrowDownRight } from 'lucide-react';
import StatusBadge from '../components/common/StatusBadge';

export default function Engineering() {
  return (
    <div className="animate-in fade-in">
      <SectionHeader title="Engineering & Range Validation" subtitle="Defining the critical path to proving the product proposition." />

      <div className="bg-white border border-[#D9D8D2] p-12 text-center mb-8">
        <h2 className="text-5xl font-light text-[#18201D] mb-2 tracking-tight">≥120 KM REAL-WORLD RANGE</h2>
        <StatusBadge type="DATAGAP">TARGET — NOT YET VALIDATED</StatusBadge>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 bg-white border border-[#D9D8D2] p-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#18201D] mb-6">Validation Chain</h3>
          <div className="flex flex-col space-y-4">
            {["Engineering Estimate", "Battery Capacity", "Vehicle Mass", "Operating Conditions", "Prototype Testing", "Repeatability", "Validated Range"].map((step, i, arr) => (
              <div key={i} className="flex items-center text-sm">
                <span className={`px-3 py-1 border text-xs font-medium ${i === 0 ? 'bg-gray-100 border-gray-300' : 'bg-white border-[#D9D8D2]'}`}>{step}</span>
                {i < arr.length - 1 && <ArrowDownRight className="w-4 h-4 ml-4 text-gray-300" />}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-[#F5F4F0] border border-[#D9D8D2] p-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#18201D] mb-6">Required Test Variables</h3>
          <table className="w-full text-sm">
            <tbody>
              {["Wh/km Consumption", "Rider Weight", "Payload", "Average Speed", "Temperature", "Traffic / Stops", "Tyre Pressure"].map((v, i) => (
                <tr key={i} className="border-b border-gray-200 last:border-0">
                  <td className="py-2 text-[#66706B]">{v}</td>
                  <td className="py-2 text-right font-medium">TBD</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-[#A9473F] mt-4 font-medium">* Real-world Wh/km empirical data is missing. Do not assume IDC equals real-world range.</p>
        </div>
      </div>
    </div>
  );
}
