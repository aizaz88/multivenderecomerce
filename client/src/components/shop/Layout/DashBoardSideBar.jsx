import React from "react";
import { AiOutlineFolderAdd, AiOutlineGift } from "react-icons/ai";
import { FiPackage, FiShoppingBag } from "react-icons/fi";
import { MdOutlineLocalOffer } from "react-icons/md";
import { RxDashboard } from "react-icons/rx";
import { VscNewFile } from "react-icons/vsc";
import { CiMoneyBill, CiSettings } from "react-icons/ci";
import { Link } from "react-router-dom";
import { BiMessageSquareDetail } from "react-icons/bi";
import { HiOutlineReceiptRefund } from "react-icons/hi";

const DashboardSideBar = ({ active, setActive }) => {
  const items = [
    {
      id: 1,
      path: "/dashboard",
      icon: <RxDashboard size={22} />,
      label: "Dashboard",
    },
    {
      id: 2,
      path: "/dashboard-orders",
      icon: <FiShoppingBag size={22} />,
      label: "All Orders",
    },
    {
      id: 3,
      path: "/dashboard-products",
      icon: <FiPackage size={22} />,
      label: "All Products",
    },
    {
      id: 4,
      path: "/dashboard-create-product",
      icon: <AiOutlineFolderAdd size={22} />,
      label: "Create Product",
    },
    {
      id: 5,
      path: "/dashboard-events",
      icon: <MdOutlineLocalOffer size={22} />,
      label: "All Events",
    },
    {
      id: 6,
      path: "/dashboard-create-event",
      icon: <VscNewFile size={22} />,
      label: "Create Event",
    },
    {
      id: 7,
      path: "/dashboard-withdraw-money",
      icon: <CiMoneyBill size={22} />,
      label: "Withdraw Money",
    },
    {
      id: 8,
      path: "/dashboard-messages",
      icon: <BiMessageSquareDetail size={22} />,
      label: "Shop Inbox",
    },
    {
      id: 9,
      path: "/dashboard-coupouns",
      icon: <AiOutlineGift size={22} />,
      label: "Discount Codes",
    },
    {
      id: 10,
      path: "/dashboard-refunds",
      icon: <HiOutlineReceiptRefund size={22} />,
      label: "Refunds",
    },
    {
      id: 11,
      path: "/settings",
      icon: <CiSettings size={22} />,
      label: "Settings",
    },
  ];

  return (
    <div className="w-full bg-white shadow-sm rounded-[10px] p-4 pt-8">
      {items.map(({ id, path, icon, label }) => (
        <Link
          key={id}
          to={path}
          onClick={() => setActive(id)}
          className="cursor-pointer flex items-center w-full mb-6"
        >
          <div className={`${active === id ? "text-red-500" : "text-[#555]"}`}>
            {icon}
          </div>
          <span
            className={`pl-3 hidden 800px:block ${
              active === id ? "text-red-500 font-medium" : "text-[#555]"
            }`}
          >
            {label}
          </span>
        </Link>
      ))}
    </div>
  );
};

export default DashboardSideBar;
