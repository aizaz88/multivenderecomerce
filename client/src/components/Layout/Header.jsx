import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "../../styles/styles.js";
import { productData, categoriesData } from "../../static/data";
import {
  AiOutlineSearch,
  AiOutlineShoppingCart,
  AiOutlineHeart,
} from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { BiMenuAltLeft } from "react-icons/bi";
//Components
import DropDown from "./DropDown";
import Cart from "../cart/Card";
import WishList from "../wishlist/WishList.jsx";
import NavBar from "./NavBar";
import { useSelector } from "react-redux";
import { backend_url } from "../../server.js";
import { RxCross1 } from "react-icons/rx";
const Header = (activeHeading) => {
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const { isSeller } = useSelector((state) => state.seller);
  const { cart } = useSelector((state) => state.cart);
  const { wishlist } = useSelector((state) => state.wishlist);
  const { allProducts } = useSelector((state) => state.products);
  const [searchData, setSearchData] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [active, setActive] = useState(false);
  const [dropDown, setDropDown] = useState(false);
  //const [activeHeading, setActiveHeading] = useState();
  const [opencart, setOpenCart] = useState(false);
  const [openwishlist, setOpenWishlist] = useState(false);

  //Mobile state
  const [open, setOpen] = useState(false);
  /////////////////////////////////
  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    const filteredProducts =
      allProducts &&
      allProducts.filter((product) =>
        product.name.toLowerCase().includes(term.toLowerCase())
      );

    setSearchData(filteredProducts);
  };

  /////////////
  window.addEventListener("scroll", () => {
    if (window.scrollY > 70) {
      setActive(true);
    } else {
      setActive(false);
    }
  });

  return (
    <>
      <div className={`${styles.section}`}>
        <div className="hidden 800px:h-[50px] 800px:my-[20px] 800px:flex items-center justify-between">
          <div>
            <Link to="/">
              <img
                src="https://shopo.quomodothemes.website/assets/images/logo.svg"
                alt="ShopO"
              />
            </Link>
          </div>
          {/* SEARCH BOX */}
          <div className="w-[50%] relative">
            <input
              type="text"
              placeholder="search products..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="h-[40px] w-full px-2  border-[2px] rounded-md"
            />
            <AiOutlineSearch
              size={30}
              className="absolute right-2 top-1.5 cursor-pointer"
            />
            {searchData && searchData.length !== 0 ? (
              <div className="absolute min-h-[30vh] bg-slate-50 shadow-sm-2 z-[9] p-4 w-full">
                {searchData &&
                  searchData.map((i, index) => {
                    const d = i.name;
                    const product_name = d.replace(/\s+/g, "-");
                    return (
                      <Link to={`/product/${product_name}`}>
                        <div className="w-full flex item-start-py-3">
                          <img
                            src={i?.images?.[0]?.url}
                            alt={i?.name || "Product"}
                            className="w-[40px] h-[40px] mr-[10px]"
                          />

                          <h1>{i.name}</h1>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            ) : null}
          </div>
          <div className={`${styles.button}`}>
            <Link to={`${isSeller ? "/dashboard" : "/shop-create"}`}>
              <h1 className="text-[#fff] flex items-center">
                {isSeller ? "Go to Dashboard" : "Become Seller"}
                <IoIosArrowForward className="ml-1" />
              </h1>
            </Link>
          </div>
        </div>
      </div>
      {/* catagories */}
      <div
        className={`${
          active === true ? "shadow-sm top-0 left-0 fixed z-10" : null
        } transition hidden 800px:flex items-center justify-between w-full bg-green-600 h-[70px]`}
      >
        <div
          className={`${styles.section} relative ${styles.noramlFlex} justify-between`}
        >
          <div onClick={() => setDropDown(!dropDown)}>
            <div className="relative h-[60px] mt-[10px] w-[270px] hidden 1000px:block">
              <BiMenuAltLeft size={30} className="absolute top-3 left-2" />
              <button
                className={`h-[100%] w-full flex justify-between items-center pl-10 bg-white font-sans text-lg font-[500] select-none rounded-t-md`}
              >
                All Catagories
              </button>
              <IoIosArrowDown
                size={20}
                className="absolute right-2 top-4 cursor-pointer"
                onClick={() => setDropDown(!dropDown)}
              />
              {dropDown ? (
                <DropDown
                  categoriesData={categoriesData}
                  setDropDown={setDropDown}
                />
              ) : null}
            </div>
          </div>
          {/* navitems*/}
          <div className={`${styles.noramlFlex}`}>
            <NavBar active={activeHeading} />
          </div>
          {/* right side navbar */}
          <div className="flex items-center">
            {/* Wishlist */}
            <div className={`${styles.noramlFlex}`}>
              <div
                className="relative cursor-pointer mr-[15px]"
                onClick={() => setOpenWishlist(true)}
              >
                <AiOutlineHeart size={30} color="rgb(255 255 255 / 83%)" />
                <span className="absolute top-0 right-0 rounded-full bg-green-300 w-4 h-4 text-black font-mono text-[12px] flex items-center justify-center">
                  {wishlist && wishlist.length}
                </span>
              </div>
            </div>

            {/* Cart */}
            <div className={`${styles.noramlFlex}`}>
              <div
                className="relative cursor-pointer mr-[15px]"
                onClick={() => setOpenCart(true)}
              >
                <AiOutlineShoppingCart
                  size={30}
                  color="rgb(255 255 255 / 83%)"
                />
                <span className="absolute top-0 right-0 rounded-full bg-green-300 w-4 h-4 text-black font-mono text-[12px] flex items-center justify-center">
                  {cart && cart.length}
                </span>
              </div>
            </div>

            {/* Profile */}
            <div className={`${styles.noramlFlex}`}>
              <div className="relative cursor-pointer mr-[15px]">
                {isAuthenticated && user?.avatar?.url ? (
                  <Link to="/profile">
                    <img
                      src={user?.avatar?.url}
                      className="w-[35px] h-[35px] rounded-full"
                      alt="Profile"
                    />
                  </Link>
                ) : (
                  <Link to="/login">
                    <CgProfile size={30} color="rgb(255 255 255 / 83%)" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*Mobile Header*/}
      <div
        className={`w-full h-[60px]  bg-[#fff] z-50 top-0 left-0 shadow-sm 800px:hidden ${
          active === true ? "shadow-sm top-0 left-0 fixed z-10" : null
        }`}
      >
        <div className="items-center w-full flex justify-between">
          <div>
            <BiMenuAltLeft
              size={40}
              className="ml-4 mt-2"
              onClick={() => setOpen(true)}
            />
          </div>
          <div>
            <Link to="/">
              <img
                src="https://shopo.quomodothemes.website/assets/images/logo.svg"
                alt="ShopO"
                className="mt-3 cursor-pointer"
              />
            </Link>
          </div>
          <div>
            <div
              className="relative mr-[20%]"
              onClick={() => setOpenCart(true)}
            >
              <AiOutlineShoppingCart size={30} />
              <span className="absolute top-0 right-0 rounded-full bg-[#3bc177] w-4 h-4 text-white font-mono text-[12px] flex items-center justify-center">
                {cart && cart.length}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile header sidebar*/}
        {open && (
          <div className="fixed w-full bg-[#0000005f] z-20 h-full top-0 left-0">
            <div className="fixed w-[70%] bg-[#fff] h-screen top-0 left-0 z-10 overflow-y-auto">
              <div className="w-full justify-between flex pr-3">
                <div>
                  <div className="relative mr-[15px]">
                    <AiOutlineHeart
                      size={30}
                      className="mt-5 ml-3"
                      onClick={() => setOpenWishlist(true) || setOpen(false)}
                    />
                    <span className="absolute top-0 right-0 rounded-full bg-[#3bc177] w-4 h-4 text-white font-mono text-[12px] flex items-center justify-center">
                      {wishlist && wishlist.length}
                    </span>
                  </div>
                </div>
                <RxCross1
                  size={30}
                  className="ml-4 mt-5"
                  onClick={() => setOpen(false)}
                />
              </div>

              <div className="my-8 w-[92%] m-auto h-[40px relative] ">
                <input
                  type="text"
                  placeholder="search products..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="h-[40px] w-full px-2 border-[#3957db] border-[2px] rounded-md"
                />

                {searchData && searchData.length !== 0 ? (
                  <div className="absolute min-h-[30vh] bg-slate-50 shadow-sm-2 z-[9] p-4">
                    {searchData &&
                      searchData.map((i, index) => {
                        const d = i.name;
                        const product_name = d.replace(/\s+/g, "-");
                        return (
                          <Link to={`/product/${product_name}`}>
                            <div className="w-full flex item-start-py-3">
                              <img
                                src={i.image_Url[0].url}
                                alt=""
                                className="w-[40px] h-[40px] mr-[10px]"
                              />
                              <h1>{i.name}</h1>
                            </div>
                          </Link>
                        );
                      })}
                  </div>
                ) : null}
              </div>

              <NavBar active={activeHeading} />
              <div className={`${styles.button} ml-4 !rounded-[4px]`}>
                <Link to="/shop-create">
                  <h1 className="text-[#fff] flex items-center">
                    Become Seller <IoIosArrowForward className="ml-1" />
                  </h1>
                </Link>
              </div>
              <br />
              <br />
              <div className="flex w-full justify-center">
                {isAuthenticated ? (
                  <div>
                    <Link to="/profile">
                      <img
                        src={`${backend_url}${user.avatar.url}`}
                        className="w-[60px] h-[60px] rounded-full border-[3px] border-[#a7f441]"
                        alt="Profile"
                      />
                    </Link>
                  </div>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-[18px] pr-[10px] text-[#000000b7]"
                    >
                      Login /
                    </Link>
                    <Link
                      to="/sign-up"
                      className="text-[18px] pr-[10px] text-[#000000b7]"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Global Modals (works on both Desktop + Mobile) */}
      {opencart && <Cart setOpenCart={setOpenCart} />}
      {openwishlist && <WishList setOpenWishlist={setOpenWishlist} />}
    </>
  );
};

export default Header;
