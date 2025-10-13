import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import Footer from "../components/Layout/Footer";
import Header from "../components/Layout/Header";
import ProductDetails from "../components/products/ProductDetails";
import SuggestedProduct from "../components/products/SuggestedProduct";
import EventCard from "../components/Events/EventCard";
import { getAllProducts } from "../redux/actions/product";
import { getAllEvents } from "../redux/actions/event";
import { useDispatch, useSelector } from "react-redux";

const ProductDetailsPage = () => {
  const { allProducts } = useSelector((state) => state.products);
  const { allEvents } = useSelector((state) => state.events); // ✅ fix slice name
  const dispatch = useDispatch();
  const { name, id } = useParams(); // handle both product name & event id
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const isEvent = queryParams.get("isEvent") === "true";

  const [data, setData] = useState(null);

  useEffect(() => {
    dispatch(getAllProducts());
    dispatch(getAllEvents());
  }, [dispatch]);

  useEffect(() => {
    if (isEvent) {
      // ✅ Find event by ID
      if (allEvents?.length > 0 && id) {
        const event = allEvents.find((e) => e._id === id);
        setData(event || null);
      }
    } else {
      // ✅ Handle product by name
      if (allProducts?.length > 0 && name) {
        const productName = name.replace(/-/g, " ");
        const product = allProducts.find((p) => p.name === productName);
        setData(product || null);
      }
    }
  }, [allProducts, allEvents, name, id, isEvent]);

  return (
    <div>
      <Header />
      {isEvent ? (
        data ? (
          <EventCard data={data} active={true} />
        ) : (
          <p>Event not found.</p>
        )
      ) : (
        <>
          <ProductDetails data={data} />
          {data && <SuggestedProduct data={data} />}
        </>
      )}
      <Footer />
    </div>
  );
};

export default ProductDetailsPage;
