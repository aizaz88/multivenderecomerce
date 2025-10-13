import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "../../../styles/styles";
import {
  AiFillHeart,
  AiFillStar,
  AiOutlineEye,
  AiOutlineHeart,
  AiOutlineShoppingCart,
  AiOutlineStar,
} from "react-icons/ai";
import { FaStarHalfAlt } from "react-icons/fa";
import ProductDetailsCard from "../ProductDetailsCard/ProductDetailsCard";
import { backend_url } from "../../../server";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../../redux/actions/wishlist";
import { addToCart } from "../../../redux/actions/cart";
import { toast } from "react-toastify";

const ProductCard = ({ data }) => {
  const [click, setClick] = useState(false);
  const [open, setOpen] = useState(false);
  const { wishlist } = useSelector((state) => state.wishlist);
  const { cart } = useSelector((state) => state.cart);

  const dispatch = useDispatch();
  // Safely create product slug
  const productName = data?.name?.replace(/\s+/g, "-") || "product";

  ////////////////////////////////////////////////////////
  useEffect(() => {
    if (wishlist && wishlist.find((i) => i._id === data._id)) {
      setClick(true);
    } else {
      setClick(false);
    }
  }, [wishlist]);

  //
  //Remove item from Wishlist
  const removeFromCartHandler = (data) => {
    setClick(!click);
    dispatch(removeFromWishlist(data));
  };
  //Add item from Wishlist

  const addToWishlistHandler = (data) => {
    setClick(!click);
    dispatch(addToWishlist(data));
  };
  //Add to cart
  const addToCartHandler = (product) => {
    const isItemExist = cart?.find((i) => i._id === product._id);
    if (isItemExist) {
      toast.error("Item Already Exists...");
    } else {
      const cartData = { ...product, qty: 1 };
      dispatch(addToCart(cartData));
      toast.success("Added to Cart successfully");
    }
  };

  return (
    <div className="w-full h-[370px] bg-white rounded-lg shadow-sm p-3 relative cursor-pointer">
      {/* Corrected: Use productName instead of product.name */}
      <Link to={`/product/${productName}`}>
        <img
          src={data?.images?.[0]?.url}
          alt={data?.name || "Product"}
          className="w-full h-[170px] object-contain"
        />
      </Link>

      <Link to={`/shop/preview/${data?.shop._id}`}>
        <h5 className={`${styles.shop_name}`}>
          {data?.shop?.name || "Loading Shop..."}
        </h5>
      </Link>

      <Link to={`/product/${productName}`}>
        <h4 className="pb-3 font-[500]">
          {data?.name?.length > 40
            ? data.name.slice(0, 40) + "..."
            : data?.name}
        </h4>
        <p>
          {data?.description?.length > 40
            ? data.description.slice(0, 40) + "..."
            : data?.description}
        </p>

        {/* Dynamic stars */}
        <div className="flex">
          {[1, 2, 3, 4, 5].map((i) => {
            if (i <= Math.floor(data?.ratings)) {
              return (
                <AiFillStar
                  key={i}
                  className="mr-2"
                  color="#f6ba00"
                  size={20}
                />
              );
            } else if (
              i === Math.floor(data?.ratings) + 1 &&
              data?.ratings % 1 !== 0
            ) {
              return (
                <FaStarHalfAlt
                  key={i}
                  className="mr-2"
                  color="#f6ba00"
                  size={20}
                />
              );
            } else {
              return (
                <AiOutlineStar
                  key={i}
                  className="mr-2"
                  color="#f6ba00"
                  size={20}
                />
              );
            }
          })}
        </div>

        {/* Pricing */}
        <div className=" flex items-center justify-between">
          <div className="flex">
            <h5 className={`${styles.productDiscountPrice}`}>
              {data?.discountPrice
                ? `${data.discountPrice}$`
                : `${data.originalPrice}$`}
            </h5>
            {data?.discountPrice && (
              <h4 className={`${styles.price}`}>{`${data.originalPrice}$`}</h4>
            )}
          </div>
          <span className="font-[400] text-[17px] text-[#68d284]">
            {data?.sold_out || 0} sold
          </span>
        </div>
      </Link>

      {/* Icons */}
      <div>
        {click ? (
          <AiFillHeart
            size={22}
            className="cursor-pointer absolute right-2 top-5"
            onClick={() => removeFromCartHandler(data)}
            color="red"
            title="Remove from wishlist"
          />
        ) : (
          <AiOutlineHeart
            size={22}
            className="cursor-pointer absolute right-2 top-5"
            onClick={() => addToWishlistHandler(data)}
            title="Add to wishlist"
          />
        )}
        <AiOutlineEye
          size={22}
          className="cursor-pointer absolute right-2 top-14"
          onClick={() => setOpen(!open)}
          title="Quick view"
        />
        <AiOutlineShoppingCart
          size={22}
          className="cursor-pointer absolute right-2 top-24"
          onClick={() => addToCartHandler(data)}
          title="Add to cart"
        />
        {open && (
          <ProductDetailsCard open={open} setOpen={setOpen} data={data} />
        )}
      </div>
    </div>
  );
};

export default ProductCard;
