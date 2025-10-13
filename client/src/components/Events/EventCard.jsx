import React from "react";
import styles from "../../styles/styles";
import CountDown from "./CountDown.jsx";
import { backend_url } from "../../server.js";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "../../redux/actions/cart.js";

const EventCard = ({ data, active }) => {
  const { cart } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  if (!data) return null; // ⬅️ skip rendering when data is missing

  console.log("Event", data);
  const addToCartHandler = (product) => {
    const isItemExist = cart?.find((i) => i._id === product._id);
    if (isItemExist) {
      toast.error("Item Already Exists...");
    } else {
      if (product.stock < 1) {
        toast.error("Product stock limited...");
      } else {
        const cartData = { ...product, qty: 1 };
        dispatch(addToCart(cartData));
        toast.success("Added to Cart successfully");
      }
    }
  };

  return (
    <div
      className={`relative w-full rounded-2xl shadow-2xl overflow-hidden ${
        active ? "unset" : "mb-12"
      } bg-gradient-to-r from-black via-green-900 to-black group flex flex-col lg:flex-row`}
    >
      {/* Left Box Image (smaller) */}
      <div className="relative w-full lg:w-1/3 h-64 lg:h-auto overflow-hidden">
        <img
          src={data?.images?.[0]?.url}
          alt={data?.name || "Event Image"}
          className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-in-out"
        />
      </div>

      {/* Right Content Box (larger) */}
      <div className="w-full lg:w-2/3 p-6 md:p-8 flex flex-col justify-center backdrop-blur-md bg-black/60 border-l border-green-300/20">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-green-300 drop-shadow-lg">
          {data?.name || "No Name"}
        </h2>
        <p className="text-sm md:text-base text-gray-200 mt-2">
          {data?.description || "No description available."}
        </p>

        {/* Pricing & Sold Info */}
        <div className="flex flex-wrap justify-between items-center py-4">
          <div className="flex items-center">
            {data?.originalPrice && (
              <h5 className="text-red-400 text-lg line-through mr-3">
                ${data.originalPrice}
              </h5>
            )}
            <h5 className="text-green-300 font-bold text-2xl drop-shadow">
              ${data?.discountPrice || data?.originalPrice || "N/A"}
            </h5>
          </div>
          <span className="px-4 py-1 rounded-full bg-green-600/80 text-white font-semibold shadow-md">
            {data?.sold || 0} Sold
          </span>
        </div>

        {/* Countdown */}
        <div className="text-green-200 font-mono">
          <CountDown data={data} />
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4 mt-4">
          <Link to={`/event/${data?._id}?isEvent=true`}>
            <div className="px-6 py-2 rounded-full bg-gradient-to-r from-green-600 to-green-300 text-black font-bold shadow-lg hover:shadow-green-500/50 transition">
              See Details
            </div>
          </Link>
          <div
            className="px-6 py-2 rounded-full bg-black border-2 border-green-300 text-green-300 font-bold shadow-lg hover:bg-green-300 hover:text-black transition cursor-pointer"
            onClick={() => addToCartHandler(data)}
          >
            Add to Cart
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
