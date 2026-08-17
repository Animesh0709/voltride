export default function Header() {
  return (
    <header className="h-20 border-b border-[#D9D8D2] flex items-center justify-between px-8 lg:px-12 shrink-0 bg-[#F5F4F0]">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-[#66706B] font-bold">Phase 8 / Final Decision</p>
        <p className="text-sm font-medium text-[#18201D] mt-0.5">Electric Two-Wheeler Product Strategy</p>
      </div>
      <div className="flex items-center text-xs text-[#66706B]">
        <span className="flex items-center">
          <span className="w-2 h-2 rounded-full bg-[#174A3A] mr-2"></span>Consolidated
        </span>
        <span className="ml-4 pl-4 border-l border-[#D9D8D2]">Aug 2026</span>
      </div>
    </header>
  );
}
