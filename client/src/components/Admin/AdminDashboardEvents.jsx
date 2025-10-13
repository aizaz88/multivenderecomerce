import React from "react";
import AdminHeader from "../Layout/AdminHeader";
import AdminSideBar from "../Layout/AdminSideBar";
import AdminAllEvents from "../components/Admin/AdminAllEvents.jsx";

const AdminDashboardProducts = () => {
  return (
    <div>
      <AdminHeader />
      <div className="w-full flex">
        <div className="flex items-start justify-between w-full">
          <div className="w-[80px] 800px:w-[330px]">
            <AdminSideBar active={6} />
          </div>
          <AdminAllEvents />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardProducts;
