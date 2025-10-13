import React from "react";
import Header from "../../components/Layout/Header";
import CheckoutSteps from "../../components/checkout/CheckoutSteps.jsx";
import Checkout from "../../components/checkout/Checkout.jsx";

import Footer from "../../components/Layout/Footer.jsx";
const CheckoutPage = () => {
  return (
    <div>
      <Header />
      <br />
      <br />
      <CheckoutSteps active={1} />
      <Checkout />
      <br />
      <br />
      <Footer />
    </div>
  );
};
export default CheckoutPage;
