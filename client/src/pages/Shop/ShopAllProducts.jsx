import React from "react";
import DashboardHeader from "../../components/shop/Layout/DashBoardHeader";
import DashboardSideBar from "../../components/shop/Layout/DashBoardSideBar";
import AllProducts from "../../components/shop/AllProducts";
const ShopAllProducts = () => {
  return (
    <div>
      <DashboardHeader />
      <div className="flex  justify-between w-full">
        <div className="w-[50px] 800px:w-[335px] sticky 800px:mt-0 ">
          <DashboardSideBar active={3} />
        </div>
        <div className="w-full justify-center flex">
          <AllProducts />
        </div>
      </div>
    </div>
  );
};

export default ShopAllProducts;
