import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-[#F5F4F0] text-[#18201D] font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F5F4F0]">
        <Header />
        <div className="flex-1 overflow-auto">
          <div className="max-w-[1400px] mx-auto p-8 lg:p-14 pb-24">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
