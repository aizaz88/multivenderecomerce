// src/components/cart/Card.jsx
import React, { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { IoBagHandleOutline } from "react-icons/io5";
import { HiOutlineMinus, HiPlus } from "react-icons/hi";
import styles from "../../styles/styles";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { backend_url } from "../../server";
import { removeFromCart, addToCart } from "../../redux/actions/cart";
import { toast } from "react-toastify";

const Card = ({ setOpenCart }) => {
  const { cart } = useSelector((state) => state.cart || { cart: [] });

  const dispatch = useDispatch();

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const totalPrice = (cart || []).reduce(
    (acc, item) => acc + (item?.qty || 1) * (item?.discountPrice || 0),
    0
  );

  const quantityChangeHandler = (data) => {
    if (!data) return;
    dispatch(addToCart(data)); // addToCart will replace existing item
  };

  return (
    <div className="fixed top-0 left-0 w-full bg-[#0000004b] h-screen z-10 ">
      <div className="fixed top-0 right-0 min-h-full w-[80%] 800px:w-[25%] bg-white flex flex-col justify-between shadow-sm ">
        {!cart || cart.length === 0 ? (
          <div className="w-full h-screen flex items-center justify-center">
            <div className="flex w-full justify-end pt-5 pr-5 fixed top-3 right-3 ">
              <RxCross1
                size={25}
                className="cursor-pointer"
                onClick={() => setOpenCart(false)}
              />
            </div>
            <h5>Cart is Empty..!</h5>
          </div>
        ) : (
          <>
            <div>
              <div className="flex w-full justify-end pt-5 pr-5">
                <RxCross1
                  size={25}
                  className="cursor-pointer "
                  onClick={() => setOpenCart(false)}
                />
              </div>
              <div className={`${styles.noramlFlex} p-4`}>
                <IoBagHandleOutline size={25} />
                <h5 className="pl-2 text-[20px] font-[]500">
                  {cart.length} Items
                </h5>
              </div>

              <br />
              <div className="w-full border-t">
                {cart.map((i, index) => (
                  <CartSingle
                    key={index}
                    data={i}
                    quantityChangeHandler={quantityChangeHandler}
                    removeFromCart={removeFromCartHandler}
                  />
                ))}
              </div>
            </div>

            <div className="px-5 mb-3 ">
              <Link to="/checkout">
                <div className="h-[45px] flex items-center justify-center w-[100%] bg-[#e44343] rounded-[5px]">
                  <h1 className="text-[#fff] text-[18px] font-[600]">
                    Checkout Now(${totalPrice.toFixed(2)})
                  </h1>
                </div>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const CartSingle = ({ data, quantityChangeHandler, removeFromCart }) => {
  const [value, setValue] = useState(data?.qty || 1);
  const totalPrice = (data?.discountPrice || 0) * value;
  console.log(data);

  const increment = (dataItem) => {
    const next = value + 1;
    if (dataItem.stock != null && next > dataItem.stock) {
      toast.error("Product stock limited..!");
      return;
    }
    setValue(next);
    quantityChangeHandler({ ...dataItem, qty: next });
  };

  const decrement = (dataItem) => {
    const next = value === 1 ? 1 : value - 1;
    setValue(next);
    quantityChangeHandler({ ...dataItem, qty: next });
  };

  console.log(``);
  return (
    <div className="border-b p-4 ">
      <div className="w-full flex item-center">
        <div>
          <div
            className={`bg-[#e44343] border border-[#e4434373] rounded-full w-[25px] h-[25px] ${styles.noramlFlex} justify-center cursor-pointer`}
            onClick={() => increment(data)}
          >
            <HiPlus size={18} color="fff" />
          </div>
          <span className="pl-[10px]">{value}</span>
          <div
            className="bg-[#a7abb14f] rounded-full w-[25px] h-[25px] justify-center cursor-pointer flex items-center"
            onClick={() => decrement(data)}
          >
            <HiOutlineMinus size={18} color="#7d879c" />
          </div>
        </div>

        <img
          src={data?.images[0].url}
          alt=""
          className="w-[75px] h-min ml-2 mr-2 rounded-[5px]"
        />

        <div className="pl-[5px]">
          <h1>{data.name}</h1>
          <h4 className="font-[400] text-[15px] text-[#00000082]">
            ${data.discountPrice} x {value}
          </h4>
          <h4 className="font-[400] text-[17px] pt-3px font-Roboto text-[#d02222]">
            US${totalPrice}
          </h4>
        </div>
        <RxCross1
          className="cursor-pointer ml-auto"
          onClick={() => removeFromCart(data._id)}
        />
      </div>
    </div>
  );
};
export default Card;
