import { Outlet } from 'react-router-dom';
import DashboardAdmin from './DashboardAdmin';

const DashboardLayout = () => {
  return (
    <div className="flex">
      {/* Sidebar ثابت */}
      <DashboardAdmin />

      {/* المحتوى */}
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;