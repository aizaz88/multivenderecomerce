// src/components/Route/ProductDetailsCard/ProductDetailsCard.jsx
import React, { useEffect, useState } from "react";
import { RxCross1 } from "react-icons/rx";
import styles from "../../../styles/styles";
import { AiOutlineMessage, AiOutlineShoppingCart } from "react-icons/ai";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { backend_url, server } from "../../../server";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "../../../redux/actions/cart";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../../redux/actions/wishlist";
import axios from "axios";

const ProductDetailsCard = ({ setOpen, data }) => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart || { cart: [] });
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const { wishlist } = useSelector((state) => state.wishlist);
  const [count, setCount] = useState(1);
  const [click, setClick] = useState(false);
  const navigate = useNavigate();

  //USE-EFFECT
  useEffect(() => {
    if (wishlist && wishlist.find((i) => i._id === data._id)) {
      setClick(true);
    } else {
      setClick(false);
    }
  }, [wishlist]);

  ///////////////////////////////////////////
  if (!data) return null;

  const decrementCount = () => {
    if (count > 1) setCount(count - 1);
  };
  const incrementCount = () => {
    setCount((c) => c + 1);
  };

  const addToCartHandler = (product) => {
    const isItemExist = cart?.find((i) => i._id === product._id);
    if (isItemExist) {
      toast.error("Item Already Exists...");
    } else {
      if (product.stock < count) {
        toast.error("Product stock limited...");
      } else {
        const cartData = { ...product, qty: count || 1 };
        dispatch(addToCart(cartData));
        toast.success("Added to Cart successfully");
      }
    }
  };
  //Remove item from Wishlist
  const removeFromWishlistHandler = (data) => {
    setClick(!click);
    dispatch(removeFromWishlist(data));
    toast.success("Removed from wishlist");
  };
  //Add item from Wishlist

  const addToWishlistHandler = (data) => {
    setClick(!click);
    dispatch(addToWishlist(data));
    toast.success("Added to Wishlist");
  };

  /////////////
  //Handler submit message
  const handleMessageSubmit = async () => {
    if (isAuthenticated) {
      const groupTitle = data._id + user._id;
      const userId = user._id;
      const sellerId = data.shop._id;
      await axios
        .post(`${server}/conversation/create-new-conversation`, {
          groupTitle,
          userId,
          sellerId,
        })
        .then((res) => {
          navigate(`/conversation/${res.data.conversation._id}`);
        })
        .catch((error) => {
          toast.error(error.response.data.message);
        });
    } else {
      toast.error("Please login to create a converstion");
    }
  };
  const productImage =
    data?.images?.[0]?.url && !data.images[0].url.startsWith("http")
      ? `${backend_url}${data.images[0].url}`
      : data?.images?.[0]?.url || "/default-product.png";

  const shopAvatar =
    data?.shop?.avatar?.url && !data.shop.avatar.url.startsWith("http")
      ? `${backend_url}${data.shop.avatar.url}`
      : data?.shop?.avatar?.url || "/default-avatar.png";

  return (
    <div className="fixed w-full h-screen top-0 left-0 bg-[#00000030] z-40 flex items-center justify-center">
      <div className="w-[90%] 800px:w-[60%] h-[90vh] overflow-y-scroll bg-white rounded-md shadow-sm relative p-4">
        <RxCross1
          size={30}
          className="absolute right-3 top-3 z-50 cursor-pointer"
          onClick={() => setOpen(false)}
        />
        <div className="block w-full 800px:flex">
          <div className="w-full 800px:w-[50%]">
            <img
              src={productImage}
              alt={data?.name}
              className="w-full h-[300px] object-contain"
            />
            <Link to={`/shop/preview/${data.shop._id}`} className="flex">
              <div className="flex items-center mt-4">
                <img
                  src={shopAvatar}
                  alt={data.shop.name}
                  className="w-[50px] h-[50px] rounded-full mr-2"
                />
                <div>
                  <h3 className={`${styles.shop_name}`}>
                    {data?.shop?.name || "Shop Name"}
                  </h3>
                </div>
              </div>
            </Link>
            <div
              className={`${styles.button} bg-[#000] mt-4 rounded-[4px] h-11 flex items-center justify-center cursor-pointer`}
            >
              <span className="text-[#fff] flex items-center">
                Send Message <AiOutlineMessage className="ml-1" />
              </span>
            </div>
            <h5 className="text-[16px] text-red-500 mt-5">
              ({data?.total_sell || 0}) sold
            </h5>
          </div>

          <div className="w-full 800px:w-[50%] pt-5 px-2">
            <h1 className={`${styles.productTitle} text-[20px] font-bold`}>
              {data?.name}
            </h1>
            <p className="mt-2">{data?.description}</p>

            <div className="flex pt-3 items-center">
              <h4
                className={`${styles.productDiscountPrice} text-lg font-semibold`}
              >
                {data?.discountPrice ? `${data.discountPrice}$` : "0$"}
              </h4>
              {data?.originalPrice && (
                <h3
                  className={`${styles.price} text-gray-500 line-through ml-3`}
                >
                  {data.originalPrice}$
                </h3>
              )}
            </div>

            <div className="flex justify-between mt-6 items-center">
              <div className="flex items-center">
                <button
                  className="bg-teal-400 text-white font-bold rounded-l px-4 py-2"
                  onClick={decrementCount}
                >
                  -
                </button>
                <span className="bg-gray-200 text-gray-800 font-medium px-4 py-[11px]">
                  {count}
                </span>
                <button
                  className="bg-teal-400 text-white font-bold rounded-r px-4 py-2"
                  onClick={incrementCount}
                >
                  +
                </button>
              </div>

              <div>
                {click ? (
                  <AiFillHeart
                    size={30}
                    className="cursor-pointer"
                    onClick={() => removeFromWishlistHandler(data)}
                    color="red"
                  />
                ) : (
                  <AiOutlineHeart
                    size={30}
                    className="cursor-pointer"
                    onClick={() => addToWishlistHandler(data)}
                  />
                )}
              </div>
            </div>

            <div
              className={`${styles.button} bg-[#000] mt-4 rounded-[4px] h-11 flex items-center justify-center cursor-pointer`}
              onClick={() => addToCartHandler(data)}
            >
              <span className="text-[#fff] flex items-center">
                Add to cart <AiOutlineShoppingCart className="ml-1" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsCard;
