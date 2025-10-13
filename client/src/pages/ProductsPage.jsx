// ProductsPage.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import ProductCard from "../components/Route/ProductCard/ProductCard";
import styles from "../styles/styles";
import { getAllProducts } from "../redux/actions/product"; // make sure this action exists

const ProductsPage = () => {
  const dispatch = useDispatch();
  const { allProducts, isLoading } = useSelector((state) => state.products);
  const [data, setData] = useState([]);
  const [searchParams] = useSearchParams();
  const categoryData = searchParams.get("category");

  // Fetch all products from backend on mount
  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  // Filter and sort products whenever allProducts or categoryData changes
  useEffect(() => {
    if (allProducts && allProducts.length > 0) {
      let filteredData = [...allProducts];

      // Filter by category if category is selected
      if (categoryData) {
        filteredData = filteredData.filter(
          (product) => product.category === categoryData
        );
      }

      // Sort by sold_out descending (best selling first)
      filteredData.sort((a, b) => (b.sold_out || 0) - (a.sold_out || 0));

      setData(filteredData);
    }
  }, [allProducts, categoryData]);

  return (
    <div>
      <Header activeHeading={3} />
      <br />
      <br />

      <div className={`${styles.section}`}>
        {isLoading ? (
          <p className="text-center text-lg">Loading Products...</p>
        ) : data && data.length > 0 ? (
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 mb-12">
            {data.map((product) => (
              <ProductCard data={product} key={product._id} />
            ))}
          </div>
        ) : (
          <h1 className="text-center w-full pb-[100px] text-[20px]">
            No Products Found!
          </h1>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductsPage;
