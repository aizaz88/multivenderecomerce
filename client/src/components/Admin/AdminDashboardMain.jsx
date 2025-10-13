import React, { useEffect, useState } from "react";
import { AiOutlineMoneyCollect } from "react-icons/ai";
import { MdBorderClear } from "react-icons/md";
import { Link } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid"; // make sure you have @mui/x-data-grid installed
import styles from "../../styles/styles"; // adjust the path if needed
import axios from "axios";
import { server } from "../../server";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrdersOfAdmin } from "../../redux/actions/order";
import Loader from "../Layout/Loader";
import { getAllSellers } from "../../redux/actions/seller";
const AdminDashboardMain = () => {
  const dispatch = useDispatch();
  const { adminOrders, isLoading } = useSelector((state) => state.orders);
  const { sellers } = useSelector((state) => state.seller);
  //get all orders of admin
  useEffect(() => {
    dispatch(getAllOrdersOfAdmin());
    dispatch(getAllSellers());
  }, []);
  // Static values
  const adminEarning =
    adminOrders &&
    adminOrders.reduce((acc, item) => acc + item.totalPrice * 0.1, 0);
  const adminBalance = adminEarning?.toFixed(2);

  // Columns for DataGrid
  const columns = [
    { field: "id", headerName: "Order ID", minWidth: 150, flex: 0.7 },
    {
      field: "status",
      headerName: "Status",
      minWidth: 130,
      flex: 0.7,
      cellClassName: (params) =>
        params.row.status === "Delivered" ? "greenColor" : "redColor",
    },
    {
      field: "itemsQty",
      headerName: "Items Qty",
      type: "number",
      minWidth: 130,
      flex: 0.7,
    },
    {
      field: "total",
      headerName: "Total",
      type: "number",
      minWidth: 130,
      flex: 0.8,
    },
    {
      field: "createdAt",
      headerName: "Order Date",
      minWidth: 130,
      flex: 0.8,
    },
  ];

  // Rows for DataGrid
  const row = [];
  adminOrders &&
    adminOrders.forEach((item) => {
      row.push({
        id: item._id,
        itemsQty: item?.cart?.reduce((acc, item) => acc + item.qty, 0),
        total: item?.totalPrice + " $",
        status: item?.status,
        createdAt: item?.createdAt.slice(0, 10),
      });
    });

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="w-full p-4">
          <h3 className="text-[22px] font-Poppins pb-2">Overview</h3>

          {/* Summary Cards */}
          <div className="w-full flex flex-wrap gap-4">
            {/* Total Earnings */}
            <div className="flex-1 min-w-[250px] bg-white shadow rounded p-5 flex flex-col justify-between">
              <div className="flex items-center">
                <AiOutlineMoneyCollect
                  size={30}
                  className="mr-2"
                  fill="#00000085"
                />
                <h3
                  className={`${styles.productTitle} !text-[18px] leading-5 !font-[400] text-[#00000085]`}
                >
                  Total Earnings
                </h3>
              </div>
              <h5 className="pt-2 pl-[36px] text-[22px] font-[500]">
                ${adminBalance}
              </h5>
            </div>

            {/* Sellers */}
            <div className="flex-1 min-w-[250px] bg-white shadow rounded p-5 flex flex-col justify-between">
              <div className="flex items-center">
                <MdBorderClear size={30} className="mr-2" fill="#00000085" />
                <h3
                  className={`${styles.productTitle} !text-[18px] leading-5 !font-[400] text-[#00000085]`}
                >
                  All Sellers
                </h3>
              </div>
              <div>
                <h5 className="pt-2 pl-[36px] text-[22px] font-[500]">
                  {sellers && sellers.length}
                </h5>
                <Link to="/admin-sellers">
                  <h5 className="pt-4 pl-2 text-[#077f9c]">View Sellers</h5>
                </Link>
              </div>
            </div>

            {/* Orders */}
            <div className="flex-1 min-w-[250px] bg-white shadow rounded p-5 flex flex-col justify-between">
              <div className="flex items-center">
                <AiOutlineMoneyCollect
                  size={30}
                  className="mr-2"
                  fill="#00000085"
                />
                <h3
                  className={`${styles.productTitle} !text-[18px] leading-5 !font-[400] text-[#00000085]`}
                >
                  All Orders
                </h3>
              </div>
              <div>
                <h5 className="pt-2 pl-[36px] text-[22px] font-[500]">
                  {adminOrders && adminOrders.length}
                </h5>
                <Link to="/admin-orders">
                  <h5 className="pt-4 pl-2 text-[#077f9c]">View Orders</h5>
                </Link>
              </div>
            </div>
          </div>

          <br />
          <h3 className="text-[22px] font-Poppins pb-2">Latest Orders</h3>
          <div className="w-full min-h-[45vh] bg-white rounded">
            <DataGrid
              rows={row}
              columns={columns}
              pageSize={4}
              disableSelectionOnClick
            />
          </div>
        </div>
      )}
    </>
  );
};

export default AdminDashboardMain;
