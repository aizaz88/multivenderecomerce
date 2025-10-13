import React from "react";
import DashboardHeader from "../../components/shop/Layout/DashBoardHeader";
import WithdrawMoney from "../../components/shop/WithdrawMoney.jsx";
import DashboardSideBar from "../../components/shop/Layout/DashBoardSideBar";

const ShopWithDrawMoneyPage = () => {
  return (
    <div>
      <DashboardHeader />
      <div className="flex items-start justify-between w-full">
        <div className="w-[80px] 800px:w-[330px]">
          <DashboardSideBar active={7} />
        </div>
        <WithdrawMoney />
      </div>
    </div>
  );
};

export default ShopWithDrawMoneyPage;
