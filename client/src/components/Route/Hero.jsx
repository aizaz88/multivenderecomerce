import React from "react";
import { Link } from "react-router-dom";
import styles from "../../styles/styles";

const Hero = () => {
  return (
    <div
      className={`relative min-h-[70vh] 800px:min-h-[80vh] bg-no-repeat w-full ${styles.noramlFlex}`}
      style={{
        backgroundImage:
          "url(https://themes.rslahmed.dev/rafcart/assets/images/banner-2.jpg)",
      }}
    >
      <div className={`${styles.section} w-[90%] 800px:w-[55%]`}>
        <div className="flex flex-col h-full text-left">
          <h1 className="text-[32px] 800px:text-[64px] font-extrabold leading-tight">
            Dare to Desire it,{" "}
            <span className="text-green-800">Own it forever</span>
          </h1>
          <p className="pt-5 text-[16px] 800px:text-[18px] font-[Poppins] font-normal text-[#000000ba] text-justify leading-[1.8]">
            Your home’s next masterpiece starts here.Because we don’t just
            ‘like’ interiors, we live them.Every piece is irresistible, designed
            to fuel your obsession and elevate your space.
          </p>
          <Link to="/products" className="inline-block mt-6">
            <div className={`${styles.button} hover:bg-green-400`}>
              <span className="text-white font-[Poppins] text-[18px]">
                Shop Now
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
