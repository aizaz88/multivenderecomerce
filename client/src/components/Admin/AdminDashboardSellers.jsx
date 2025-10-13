import React from "react";
import AdminHeader from "../Layout/AdminHeader.jsx";
import AdminSideBar from "../Layout/AdminSideBar.jsx";
import AdminAllSellers from "../components/Admin/AdminAllSellers.jsx";
const AdminDashboardPage = () => {
  return (
    <div>
      <AdminHeader />
      <div className="flex w-full">
        <div className="item-start justify-between flex w-full">
          <div className="w-[80px] 800px:w-[330px]">
            <AdminSideBar active={3} />
          </div>
          <AdminAllSellers />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
