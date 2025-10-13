import React, { useState, useEffect } from "react";
import { RxCross1 } from "react-icons/rx";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import {
  CardNumberElement,
  CardCvcElement,
  useStripe,
  useElements,
  CardExpiryElement,
} from "@stripe/react-stripe-js";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { server } from "../../server";
import { toast } from "react-toastify";
// Fake styles for inputs/buttons – replace with your Tailwind or CSS
const styles = {
  input: "w-full border rounded px-2 py-2 outline-none mb-2",
  button:
    "w-full bg-[#f63b60] hover:bg-pink-700 transition text-white py-2 px-4 rounded font-semibold",
};

const Payment = () => {
  const [orderData, setOrderData] = useState({});
  const [open, setOpen] = useState(false);
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  useEffect(() => {
    const orderData = JSON.parse(localStorage.getItem("latestOrder"));
    setOrderData(orderData);
  }, []);

  ///////////////////////////////////////////////////////////////
  const createOrder = (data, actions) => {};

  const onApprove = async (data, actions) => {};

  const paypalPaymentHandler = async (paymentInfo) => {};

  const paymentData = {
    amount: Math.round(orderData?.totalPrice * 100),
  };

  const order = {
    cart: orderData?.cart,
    shippingAddress: orderData?.shippingAddress,
    user: user && user,
    totalPrice: orderData?.totalPrice,
  };

  const paymentHandler = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: { "Content-Type": "application/json" },
      };

      const { data } = await axios.post(
        `${server}/payment/process`,
        paymentData,
        config
      );

      const client_secret = data.client_secret;

      if (!stripe || !elements) return;
      const result = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: elements.getElement(CardNumberElement),
        },
      });

      if (result.error) {
        toast.error(result.error.message);
      } else {
        if (result.paymentIntent.status === "succeeded") {
          order.paymentInfo = {
            id: result.paymentIntent.id,
            status: result.paymentIntent.status,
            type: "Credit Card",
          };
          await axios
            .post(`${server}/order/create-order`, order, config)
            .then((res) => {
              setOpen(false);
              navigate("/order/success");
              toast.success("Order Successful");
              localStorage.setItem("cartItems", JSON.stringify([]));
              localStorage.setItem("latestOrder", JSON.stringify([]));
              window.location.reload();
            });
        }
      }
    } catch (error) {
      toast.error(error);
    }
  };

  const cashOnDeliveryHandler = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: { "Content-Type": "application/json" },
      };

      order.paymentInfo = {
        type: "Cash On Delivery",
      };

      await axios
        .post(`${server}/order/create-order`, order, config)
        .then((res) => {
          setOpen(false);
          navigate("/order/success");
          toast.success("Order Successful");
          localStorage.setItem("cartItems", JSON.stringify([]));
          localStorage.setItem("latestOrder", JSON.stringify([]));
          window.location.reload();
        });
    } catch (error) {
      toast.error(error);
    }
  };
  return (
    <div className="w-full flex flex-col items-center py-8">
      <div className="w-[90%] lg:w-[70%] block lg:flex gap-6">
        <div className="w-full lg:w-[65%]">
          <PaymentInfo
            user={user}
            open={open}
            setOpen={setOpen}
            onApprove={onApprove}
            createOrder={createOrder}
            paypalPaymentHandler={paypalPaymentHandler}
            paymentHandler={paymentHandler}
            cashOnDeliveryHandler={cashOnDeliveryHandler}
          />
        </div>
        <div className="w-full lg:w-[35%] mt-8 lg:mt-0">
          <CartData orderData={orderData} />
        </div>
      </div>
    </div>
  );
};

const PaymentInfo = ({
  user,
  open,
  setOpen,
  createOrder,
  paypalPaymentHandler,
  onApprove,
  paymentHandler,
  cashOnDeliveryHandler,
}) => {
  const [select, setSelect] = useState(1);

  return (
    <div className="w-full bg-white rounded-md p-5 pb-8 shadow">
      {/* Card Payment */}
      <div
        className="flex w-full pb-5 border-b mb-2 cursor-pointer"
        onClick={() => setSelect(1)}
      >
        <div className="w-[25px] h-[25px] rounded-full border-[3px] border-gray-600 flex items-center justify-center">
          {select === 1 && (
            <div className="w-[13px] h-[13px] bg-gray-700 rounded-full" />
          )}
        </div>
        <h4 className="text-[18px] pl-2 font-semibold text-gray-700">
          Pay with Debit/Credit Card
        </h4>
      </div>

      {select === 1 ? (
        <div className="w-full flex border-b">
          <form className="w-full" onSubmit={paymentHandler}>
            <div className="w-full flex pb-3">
              <div className="w-[50%]">
                <label className="block pb-2">Name On Card</label>
                <input
                  required
                  placeholder={user && user.name}
                  className={`${styles.input} !w-[95%] text-[#444]`}
                  value={user && user.name}
                />
              </div>
              <div className="w-[50%]">
                <label className="block pb-2">Exp Date</label>
                <CardExpiryElement
                  className={`${styles.input}`}
                  options={{
                    style: {
                      base: {
                        fontSize: "19px",
                        lineHeight: 1.5,
                        color: "#444",
                      },
                      empty: {
                        color: "#3a120a",
                        backgroundColor: "transparent",
                        "::placeholder": {
                          color: "#444",
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>

            <div className="w-full flex pb-3">
              <div className="w-[50%]">
                <label className="block pb-2">Card Number</label>
                <CardNumberElement
                  className={`${styles.input} !h-[35px] !w-[95%]`}
                  options={{
                    style: {
                      base: {
                        fontSize: "19px",
                        lineHeight: 1.5,
                        color: "#444",
                      },
                      empty: {
                        color: "#3a120a",
                        backgroundColor: "transparent",
                        "::placeholder": {
                          color: "#444",
                        },
                      },
                    },
                  }}
                />
              </div>
              <div className="w-[50%]">
                <label className="block pb-2">CVV</label>
                <CardCvcElement
                  className={`${styles.input} !h-[35px]`}
                  options={{
                    style: {
                      base: {
                        fontSize: "19px",
                        lineHeight: 1.5,
                        color: "#444",
                      },
                      empty: {
                        color: "#3a120a",
                        backgroundColor: "transparent",
                        "::placeholder": {
                          color: "#444",
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>
            <input
              type="submit"
              value="Submit"
              className={`${styles.button} !bg-[#f63b60] text-[#fff] h-[45px] rounded-[5px] cursor-pointer text-[18px] font-[600]`}
            />
          </form>
        </div>
      ) : null}

      {/* PayPal */}
      <div
        className="flex w-full pb-5 border-b mb-2 cursor-pointer"
        onClick={() => setSelect(2)}
      >
        <div className="w-[25px] h-[25px] rounded-full border-[3px] border-gray-600 flex items-center justify-center">
          {select === 2 && (
            <div className="w-[13px] h-[13px] bg-gray-700 rounded-full" />
          )}
        </div>
        <h4 className="text-[18px] pl-2 font-semibold text-gray-700">
          Pay with PayPal
        </h4>
      </div>

      {select === 2 && (
        <div className="w-full">
          <button className={styles.button} onClick={() => setOpen(true)}>
            Pay with PayPal
          </button>
          {open && (
            <div className="w-full fixed top-0 left-0 bg-black/50 h-screen flex items-center justify-center z-[99999]">
              <div className="w-full lg:w-[40%] bg-white rounded-md shadow p-6 relative">
                <RxCross1
                  size={30}
                  className="absolute top-3 right-3 cursor-pointer"
                  onClick={() => setOpen(false)}
                />
                <PayPalScriptProvider options={{ "client-id": "test" }}>
                  <PayPalButtons
                    style={{ layout: "vertical" }}
                    createOrder={(data, actions) =>
                      actions.order.create({
                        purchase_units: [
                          {
                            amount: { value: 0 },
                          },
                        ],
                      })
                    }
                    onApprove={(data, actions) =>
                      actions.order.capture().then(() => {
                        alert("PayPal Payment Successful (frontend demo only)");
                        setOpen(false);
                      })
                    }
                  />
                </PayPalScriptProvider>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Cash on Delivery */}
      <div
        className="flex w-full pb-5 border-b mb-2 cursor-pointer"
        onClick={() => setSelect(3)}
      >
        <div className="w-[25px] h-[25px] rounded-full border-[3px] border-gray-600 flex items-center justify-center">
          {select === 3 && (
            <div className="w-[13px] h-[13px] bg-gray-700 rounded-full" />
          )}
        </div>
        <h4 className="text-[18px] pl-2 font-semibold text-gray-700">
          Cash on Delivery
        </h4>
      </div>

      {select === 3 && (
        <form className="w-full" onSubmit={cashOnDeliveryHandler}>
          <input type="submit" value="Confirm COD" className={styles.button} />
        </form>
      )}
    </div>
  );
};

const CartData = ({ orderData }) => {
  const shipping = orderData?.shipping?.toFixed(2);
  return (
    <div className="w-full bg-white rounded-md p-5 shadow">
      <div className="flex justify-between">
        <h3 className="text-[16px] text-gray-600">Subtotal:</h3>
        <h5 className="text-[18px] font-semibold">
          ${orderData?.subTotalPrice}
        </h5>
      </div>
      <div className="flex justify-between mt-2">
        <h3 className="text-[16px] text-gray-600">Shipping:</h3>
        <h5 className="text-[18px] font-semibold">${shipping}</h5>
      </div>
      <div className="flex justify-between mt-2 border-b pb-2">
        <h3 className="text-[16px] text-gray-600">Discount:</h3>
        <h5 className="text-[18px] font-semibold">
          {orderData?.discountPrice ? "$" + orderData.discountPrice : "-"}
        </h5>
      </div>
      <h5 className="text-[20px] font-bold text-end mt-3">
        ${orderData?.totalPrice}
      </h5>
    </div>
  );
};

export default Payment;
