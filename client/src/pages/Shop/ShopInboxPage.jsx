import React from "react";
import DashBoardHeader from "../../components/shop/Layout/DashBoardHeader.jsx";
import DashBoardSideBar from "../../components/shop/Layout/DashBoardSideBar.jsx";
import DashboardMessages from "../../components/shop/DashboardMessages.jsx";
const ShopDashBoardPage = () => {
  return (
    <div>
      <DashBoardHeader />
      <div className="flex  w-full">
        <div className="w-[50px] 800px:w-[335px] sticky 800px:mt-0 ">
          <DashBoardSideBar active={8} />
        </div>
        <DashboardMessages />
      </div>
    </div>
  );
};

export default ShopDashBoardPage;
