import React from 'react';

export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-8 border-b border-[#D9D8D2] pb-4">
      <h2 className="text-2xl font-light text-[#18201D] tracking-tight">{title}</h2>
      {subtitle && <p className="text-[#66706B] mt-1 text-sm">{subtitle}</p>}
    </div>
  );
}
