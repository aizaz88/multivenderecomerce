import React, { useEffect, useState } from "react";
import { BsFillBagFill } from "react-icons/bs";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styles from "../styles/styles";
import { RxCross1 } from "react-icons/rx";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { getAllUserOrders } from "../redux/actions/order";
import { backend_url, server } from "../server";
import axios from "axios";
import { toast } from "react-toastify";

const UserOrderDetails = () => {
  const { orders } = useSelector((state) => state.orders);
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [rating, setRating] = useState(1);

  const { id } = useParams();

  useEffect(() => {
    if (user?._id) {
      dispatch(getAllUserOrders(user._id));
    }
  }, [dispatch, user?._id]);

  const data = orders && orders.find((item) => item._id === id);

  ///////////////////////////////////////////////
  //Review Product Hadler
  const reviewHandler = async (e) => {
    await axios
      .put(
        `${server}/product/create-new-review`,
        {
          user,
          rating,
          comment,
          productId: selectedItem?._id,
          orderId: id,
        },
        { withCredentials: true }
      )
      .then((res) => {
        toast.success(res.data.message);
        dispatch(getAllUserOrders(user._id));
        setComment("");
        setRating(null);
        setOpen(false);
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const refundHandler = async () => {
    await axios
      .put(`${server}/order/order-refund/${id}`, {
        status: "Proccessing refund",
      })
      .then((res) => {
        toast.success(res.data.message);
        dispatch(getAllUserOrders(user._id));
      })
      .catch((error) => {
        toast.error(error.response.data.message);
      });
  };
  return (
    <div className={`py-4 min-h-screen ${styles.section}`}>
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center">
          <BsFillBagFill size={30} color="crimson" />
          <h1 className="pl-2 text-[25px]">Order Details</h1>
        </div>
      </div>

      <div className="w-full flex items-center justify-between pt-6">
        <h5 className="text-[#00000084]">
          Order ID: <span>#{data?._id?.slice(0, 8)}</span>
        </h5>
        <h5 className="text-[#00000084]">
          Placed on: <span>{data?.createdAt?.slice(0, 10)}</span>
        </h5>
      </div>

      {/* Order items */}
      <br />
      {data &&
        data?.cart.map((item, index) => (
          <div key={index} className="w-full flex items-start mb-5">
            <img
              src={`${backend_url}${item.images[0]?.url}`}
              alt={item.name}
              className="w-[80px] h-[80px] object-cover rounded"
            />
            <div className="w-full">
              <h5 className="pl-3 text-[20px]">{item.name}</h5>
              <h5 className="pl-3 text-[20px] text-[#00000091]">
                US${item.discountPrice} x {item.qty}
              </h5>
            </div>
            {!item.isReviewed && data?.status === "Delivered" && (
              <div
                className={`${styles.button} text-[#fff]`}
                onClick={() => {
                  setOpen(true);
                  setSelectedItem(item);
                }}
              >
                Write a review
              </div>
            )}
          </div>
        ))}

      {/* Review popup (dummy, no API call) */}
      {open && (
        <div className="w-full fixed top-0 left-0 h-screen bg-[#0005] z-50 flex items-center justify-center">
          <div className="w-[50%] bg-[#fff] shadow rounded-md p-3">
            <div className="w-full flex justify-end p-3">
              <RxCross1
                size={30}
                onClick={() => setOpen(false)}
                className="cursor-pointer"
              />
            </div>
            <h2 className="text-[30px] font-[500] text-center">
              Give a Review
            </h2>

            <div className="w-full flex mt-4">
              <img
                src={`${backend_url}${selectedItem?.images[0]?.url}`}
                alt={selectedItem?.name}
                className="w-[80px] h-[80px] object-cover"
              />
              <div>
                <div className="pl-3 text-[20px]">{selectedItem?.name}</div>
                <h4 className="pl-3 text-[20px]">
                  US${selectedItem?.discountPrice} x {selectedItem?.qty}
                </h4>
              </div>
            </div>

            <h5 className="pl-3 text-[20px] font-[500] mt-4">
              Give a Rating <span className="text-red-500">*</span>
            </h5>
            <div className="flex w-full ml-2 pt-1">
              {[1, 2, 3, 4, 5].map((i) =>
                rating >= i ? (
                  <AiFillStar
                    key={i}
                    className="mr-1 cursor-pointer"
                    color="rgb(246,186,0)"
                    size={25}
                    onClick={() => setRating(i)}
                  />
                ) : (
                  <AiOutlineStar
                    key={i}
                    className="mr-1 cursor-pointer"
                    color="rgb(246,186,0)"
                    size={25}
                    onClick={() => setRating(i)}
                  />
                )
              )}
            </div>

            <textarea
              className="mt-4 w-[95%] border p-2 outline-none"
              placeholder="How was your product?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <div
              className={`${styles.button} text-white text-[20px] mt-4`}
              onClick={reviewHandler} // just closes popup
            >
              Submit
            </div>
          </div>
        </div>
      )}

      {/* Footer details */}
      <div className="border-t w-full text-right mt-6">
        <h5 className="pt-3 text-[18px]">
          Total Price: <strong>US${data?.totalPrice}</strong>
        </h5>
      </div>

      <div className="w-full 800px:flex items-center mt-6">
        <div className="w-full 800px:w-[60%]">
          <h4 className="pt-3 text-[20px] font-[600]">Shipping Address:</h4>
          <h4 className="pt-3 text-[20px]">
            {data?.shippingAddress.address1 +
              " " +
              data?.shippingAddress.address2}
          </h4>
          <h4 className=" text-[20px]">{data?.shippingAddress.country}</h4>
          <h4 className=" text-[20px]">{data?.shippingAddress.city}</h4>
          <h4 className=" text-[20px]">{data?.user?.phoneNumber}</h4>
        </div>

        <div className="w-full 800px:w-[40%]">
          <h4 className="pt-3 text-[20px]">Payment Info:</h4>
          <h4>Status: {data?.paymentInfo?.status || "Not Paid"}</h4>

          {data?.status === "Delivered" && (
            <div
              className={`${styles.button} text-white mt-4`}
              onClick={refundHandler}
            >
              Give a Refund
            </div>
          )}
        </div>
      </div>

      <Link to="/" className="block mt-6">
        <div className={`${styles.button} text-white`}>Send Message</div>
      </Link>
    </div>
  );
};

export default UserOrderDetails;
