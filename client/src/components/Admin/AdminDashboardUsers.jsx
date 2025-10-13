import React from "react";
import AdminHeader from "../../components/Layout/AdminHeader.jsx";
import AdminSideBar from "../../components/Layout/AdminSideBar.jsx";
import AdminAllUsers from "../../components/Admin/AdminAllUsers.jsx";
const AdminDashboardPage = () => {
  return (
    <div>
      <AdminHeader />
      <div className="flex w-full">
        <div className="item-start justify-between flex w-full">
          <div className="w-[80px] 800px:w-[330px]">
            <AdminSideBar active={4} />
          </div>
          <AdminAllUsers />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
