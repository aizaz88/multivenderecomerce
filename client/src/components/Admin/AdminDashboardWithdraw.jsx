import React from "react";
import AdminHeader from "../Layout/AdminHeader";
import AdminSideBar from "../Layout/AdminSideBar";
import AdminWithdrawRequest from "../components/Admin/AdminWithdrawRequest.jsx";

const AdminDashboardProducts = () => {
  return (
    <div>
      <AdminHeader />
      <div className="w-full flex">
        <div className="flex items-start justify-between w-full">
          <div className="w-[80px] 800px:w-[330px]">
            <AdminSideBar active={7} />
          </div>
          <AdminWithdrawRequest />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardProducts;
