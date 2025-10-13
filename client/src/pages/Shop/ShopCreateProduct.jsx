import React from "react";
import DashBoardHeader from "../../components/shop/Layout/DashBoardHeader.jsx";
import DashBoardSideBar from "../../components/shop/Layout/DashBoardSideBar.jsx";
import CreateProduct from "../../components/shop/CreateProduct.jsx";

const ShopCreateProduct = () => {
  return (
    <div>
      <DashBoardHeader />
      <div className="flex items-center justify-between w-full">
        <div className="w-[50px] 800px:w-[335px] sticky 800px:mt-0 ">
          <DashBoardSideBar active={4} />
        </div>
        <div className="w-full justify-center flex">
          <CreateProduct />
        </div>
      </div>
    </div>
  );
};

export default ShopCreateProduct;
