import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../components/Layout/Header";
import Loader from "../components/Layout/Loader";
import ProductCard from "../components/Route/ProductCard/ProductCard";
import styles from "../styles/styles";
import Footer from "../components/Layout/Footer";
import { getAllProducts } from "../redux/actions/product";

const BestSellingPage = () => {
  const [data, setData] = useState([]);
  const dispatch = useDispatch();
  const { allProducts, isLoading } = useSelector((state) => state.products);

  // 🔹 Fetch ALL products
  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  // 🔹 Sort products by sold_out
  useEffect(() => {
    if (allProducts?.length > 0) {
      const sortedData = [...allProducts].sort(
        (a, b) => (b.sold_out || 0) - (a.sold_out || 0)
      );
      setData(sortedData);
    }
  }, [allProducts]);

  if (isLoading) return <Loader />;

  //console.log(data);
  return (
    <div>
      <Header activeHeading={2} />
      <br />
      <br />
      <div className={`${styles.section}`}>
        {data.length === 0 ? (
          <p className="text-center text-lg text-gray-500">No products found</p>
        ) : (
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-4 lg:gap-[25px] xl:grid-cols-5 xl:gap-[30px] mb-12">
            {data.map((product) => (
              <ProductCard data={product} key={product._id} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default BestSellingPage;
