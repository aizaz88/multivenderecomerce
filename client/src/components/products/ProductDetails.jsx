import React, { useEffect, useState } from "react";
import {
  AiFillHeart,
  AiFillStar,
  AiOutlineHeart,
  AiOutlineMessage,
  AiOutlineShoppingCart,
  AiOutlineStar,
} from "react-icons/ai";
import { Link, useNavigate, useParams } from "react-router-dom";
import styles from "../../styles/styles";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "../../redux/actions/product";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../redux/actions/wishlist";
import { addToCart } from "../../redux/actions/cart";
import { backend_url, server } from "../../server";
import axios from "axios";

const ProductDetails = ({ data }) => {
  const { allProducts, loading } = useSelector((state) => state.products);
  const { cart } = useSelector((state) => state.cart);
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const { seller } = useSelector((state) => state.seller);

  const { name } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [count, setCount] = useState(1);
  const [select, setSelect] = useState(0);
  const [click, setClick] = useState(false);

  // 🔹 Fetch all products once
  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  // 🔹 Find product by name from URL
  useEffect(() => {
    if (allProducts.length > 0 && name) {
      const productName = name.replace(/-/g, " ");
      const foundProduct = allProducts.find((p) => p.name === productName);
      setProduct(foundProduct || null);
    }
  }, [allProducts, name]);

  const incrementCount = () => setCount(count + 1);
  const decrementCount = () => count > 1 && setCount(count - 1);

  //Remove item from Wishlist
  const removeFromWishlistHandler = (data) => {
    dispatch(removeFromWishlist(data));
    toast.success("Removed from wishlist");
    setClick(!click);
  };
  //Add item from Wishlist

  const addToWishlistHandler = (data) => {
    setClick(!click);
    dispatch(addToWishlist(data));
    toast.success("Added to Wishlist");
  };
  //Add to cart handler-----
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

  ///////////////////////////
  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!product) return <p className="text-center py-10">Product Not Found</p>;

  // 🔹 Rating calculations
  // 🔹 Rating calculations across all products
  const totalReviews = allProducts?.reduce(
    (acc, product) => acc + (product.reviews?.length || 0),
    0
  );

  const totalRatings = allProducts?.reduce(
    (acc, product) =>
      acc +
      (product.reviews?.reduce((sum, review) => sum + review.rating, 0) || 0),
    0
  );

  const averageRating =
    totalReviews > 0 ? (totalRatings / totalReviews).toFixed(1) : "0.0";

  return (
    <div className="bg-white">
      <div className={`${styles.section} w-[90%] 800px:w-[80%]`}>
        <div className="w-full py-5">
          <div className="block w-full 800px:flex">
            {/* LEFT - Product Images */}
            <div className="w-full 800px:w-[50%]">
              <img
                src={product.images?.[select]?.url}
                alt={product.name}
                className="w-[80%] mx-auto"
              />
              <div className="w-full flex flex-wrap">
                {product.images?.map((img, index) => (
                  <img
                    key={index}
                    src={img.url}
                    alt={product.name}
                    className={`h-[100px] mr-3 mt-3 cursor-pointer border ${
                      select === index ? "border-blue-500" : ""
                    }`}
                    onClick={() => setSelect(index)}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT - Product Info */}
            <div className="w-full 800px:w-[50%] pt-5">
              <h1 className={`${styles.productTitle}`}>{product.name}</h1>
              <p>{product.description}</p>
              <p className="text-gray-600">Category: {product.category}</p>
              <p className="text-gray-600">Stock: {product.stock}</p>
              <p className="text-gray-600">Tags: {product.tags}</p>

              <div className="flex pt-3 items-center">
                <h4 className={`${styles.productDiscountPrice}`}>
                  ${product.discountPrice}
                </h4>
                {product.originalPrice && (
                  <h3 className={`${styles.price} ml-2`}>
                    ${product.originalPrice}
                  </h3>
                )}
              </div>

              {/* Quantity and Wishlist */}
              <div className="flex items-center mt-12 justify-between pr-3">
                <div>
                  <button
                    className="bg-gradient-to-r from-teal-400 to-teal-500 text-white font-bold px-4 py-2"
                    onClick={decrementCount}
                  >
                    -
                  </button>
                  <span className="bg-gray-200 text-gray-800 font-medium px-4 py-[11px]">
                    {count}
                  </span>
                  <button
                    className="bg-gradient-to-r from-teal-400 to-teal-500 text-white font-bold px-4 py-2"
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
                      color="red"
                      onClick={() => removeFromWishlistHandler(data._id)}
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

              {/* Add to cart */}
              <div
                className={`${styles.button} !mt-6 !rounded !h-11 flex items-center`}
                onClick={() => addToCartHandler(data)}
              >
                <span className="text-white flex items-center">
                  Add to cart <AiOutlineShoppingCart className="ml-1" />
                </span>
              </div>

              {/* Shop Info */}
              <div className="flex items-center pt-8">
                <Link to={`/shop/preview/${product.shop?._id}`}>
                  <img
                    src={product.shop?.avatar?.url}
                    alt={product.shop?.name}
                    className="w-[50px] h-[50px] rounded-full mr-2"
                  />
                </Link>
                <div className="pr-8">
                  <Link to={`/shop/preview/${product.shop?._id}`}>
                    <h3 className={`${styles.shop_name}`}>
                      {product.shop?.name}
                    </h3>
                  </Link>
                  <h5 className="pb-3 text-[15px]">
                    ({averageRating}/5) Ratings
                  </h5>
                </div>
                <div
                  className={`${styles.button} bg-[#6443d1] mt-4 !rounded !h-11`}
                  onClick={handleMessageSubmit}
                >
                  <span className="text-white flex items-center">
                    Send Message <AiOutlineMessage className="ml-1" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT DETAILS INFO */}
        <ProductDetailsInfo
          product={product}
          totalReviews={totalReviews}
          averageRating={averageRating}
        />
      </div>
    </div>
  );
};

// 🔹 Tabs (Product Details, Reviews, Seller Info)
const ProductDetailsInfo = ({ product, totalReviews, averageRating }) => {
  const [active, setActive] = useState(1);
  const { allProducts } = useSelector((state) => state.products);

  return (
    <div className="bg-[#f5f6fb] px-3 800px:px-10 py-2 rounded mt-5">
      {/* Tabs */}
      <div className="w-full flex justify-between border-b pt-5 pb-2">
        {["Product Details", "Product Reviews", "Seller Information"].map(
          (tab, i) => (
            <div key={i} className="relative">
              <h5
                className="text-[#000] text-[18px] font-[600] cursor-pointer"
                onClick={() => setActive(i + 1)}
              >
                {tab}
              </h5>
              {active === i + 1 && (
                <div className={`${styles.active_indicator}`} />
              )}
            </div>
          )
        )}
      </div>

      {/* Product Details */}
      {active === 1 && (
        <p className="py-4 text-[18px] leading-8">{product.description}</p>
      )}

      {/* Product Reviews */}
      {active === 2 && (
        <div className="w-full min-h-[40vh] py-6">
          {product.reviews?.length > 0 ? (
            <div className="flex flex-col gap-5">
              {product.reviews.map((review, index) => (
                <div
                  key={index}
                  className="w-full bg-white rounded-lg shadow p-4 flex items-start gap-4"
                >
                  {/* Avatar */}
                  <img
                    src={review.user?.avatar?.url}
                    alt={review.user?.name || "User"}
                    className="w-[50px] h-[50px] rounded-full object-cover"
                  />

                  {/* Review Content */}
                  <div className="flex-1">
                    {/* Name & Date */}
                    <div className="flex justify-between items-center">
                      <h3 className="font-[600] text-[17px]">
                        {review.user?.name || "Anonymous"}
                      </h3>
                      <span className="text-[14px] text-gray-500">
                        {review.createdAt?.slice(0, 10)}
                      </span>
                    </div>

                    {/* Stars */}
                    <div className="flex mt-1">
                      {[1, 2, 3, 4, 5].map((star) =>
                        review.rating >= star ? (
                          <AiFillStar
                            key={star}
                            size={20}
                            color="rgb(246,186,0)"
                          />
                        ) : (
                          <AiOutlineStar
                            key={star}
                            size={20}
                            color="rgb(246,186,0)"
                          />
                        )
                      )}
                    </div>

                    {/* Comment */}
                    <p className="mt-2 text-[15px] text-gray-700 leading-6">
                      {review.comment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <h5 className="text-center text-[18px] text-gray-500">
              No Reviews yet!
            </h5>
          )}
        </div>
      )}

      {/* Seller Info */}
      {active === 3 && (
        <div className="p-5 flex flex-col 800px:flex-row 800px:justify-between">
          {/* Shop Info */}
          <div className="flex items-center">
            <img
              src={product?.shop?.avatar?.url}
              alt={product?.shop?.name || "Shop"}
              className="w-[50px] h-[50px] rounded-full"
            />
            <div className="pl-3">
              <h3 className={`${styles.shop_name}`}>{product?.shop?.name}</h3>
              <h5 className="pb-2 text-[15px]">({averageRating}/5) Ratings</h5>
            </div>
          </div>

          {/* Shop Details */}
          <div className="w-full 800px:w-[50%] mt-5 800px:mt-0 flex flex-col items-end">
            <div className="text-left">
              <h5 className="font-[600]">
                Joined on:{" "}
                <span className="font-[500]">
                  {product?.shop?.createdAt?.slice(0, 10) || "N/A"}
                </span>
              </h5>
              <h5 className="font-[600] pt-3">
                Total Products:{" "}
                <span className="font-[500]">{allProducts.length || 0}</span>
              </h5>
              <h5 className="font-[600] pt-3">
                Total Reviews:{" "}
                <span className="font-[500]">{totalReviews || 0}</span>
              </h5>
              <Link to={`/shop/preview/${product?.shop?._id}`}>
                <div
                  className={`${styles.button} !rounded-[4px] !h-[39.5px] mt-3`}
                >
                  <h4 className="text-white">Visit Shop</h4>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
