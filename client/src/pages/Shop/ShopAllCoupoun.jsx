import React from "react";
import DashboardHeader from "../../components/shop/Layout/DashBoardHeader";
import DashboardSideBar from "../../components/shop/Layout/DashBoardSideBar";
import AllCoupons from "../../components/shop/AllCoupons.jsx";

const ShopAllCoupoun = () => {
  return (
    <div>
      <DashboardHeader />
      <div className="flex  justify-between w-full">
        <div className="w-[50px] 800px:w-[335px] sticky 800px:mt-0 ">
          <DashboardSideBar active={9} />
        </div>
        <div className="w-full justify-center flex">
          <AllCoupons />
        </div>
      </div>
    </div>
  );
};

export default ShopAllCoupoun;
