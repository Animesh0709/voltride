import { NavLink } from 'react-router-dom';

const navItems = [
  { id: '01', path: '/overview', label: 'Overview' },
  { id: '02', path: '/customer', label: 'Customer' },
  { id: '03', path: '/competition', label: 'Competition' },
  { id: '04', path: '/product', label: 'Product' },
  { id: '05', path: '/economics', label: 'Economics' },
  { id: '06', path: '/policy', label: 'Policy' },
  { id: '07', path: '/engineering', label: 'Engineering' },
  { id: '08', path: '/risks', label: 'Risks' },
  { id: '09', path: '/validation', label: 'Validation' },
  { id: '10', path: '/decision', label: 'Decision' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-[#D9D8D2] bg-[#F5F4F0] flex flex-col justify-between shrink-0 hidden md:flex">
      <div>
        <div className="p-8 pb-12">
          <h1 className="text-2xl font-bold tracking-tight text-[#174A3A] leading-none">VOLT<br/>RIDE</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#66706B] mt-3 font-semibold">Electric Mobility Strategy</p>
        </div>
        <nav className="flex flex-col px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `text-left px-4 py-2 text-sm transition-colors flex items-center ${
                  isActive
                    ? 'bg-[#174A3A] text-white font-medium shadow-sm'
                    : 'text-[#66706B] hover:text-[#18201D] hover:bg-[#EBEAE4]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`text-[10px] mr-3 font-bold ${isActive ? 'text-[#B58A4A]' : 'text-gray-400'}`}>
                    {item.id}
                  </span>
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-8 border-t border-[#D9D8D2]">
        <p className="text-[10px] uppercase tracking-widest text-[#18201D] font-bold">Phase 8</p>
        <p className="text-xs text-[#66706B] mt-1">Final Decision Dashboard</p>
      </div>
    </aside>
  );
}
