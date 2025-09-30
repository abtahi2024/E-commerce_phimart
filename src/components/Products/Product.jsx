
import React, { useEffect, useState } from "react";
import ProductItem from "./ProductItem";
import { Navigation } from "swiper/modules";
import { SwiperSlide, Swiper } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import ErrorAlert from "../ErrorAlert";
import apiClient from "../../services/api-client";
const Product = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true);
    apiClient
      .get("/products/")
      .then((res) => {
        setProducts(res.data.results);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-base-100">
      <div className="py-12 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-center px-4 md:px-8 mb-4 md:mb-4">
          <h2 className="text-3xl md:text-4xl font-bold">Trending Products</h2>
          <button type="button" className="btn btn-secondary">
            <a href="#">View All</a>
          </button>
        </div>
        {/* Loading */}
        {isLoading && (
          <div className="flex justify-center items-center py-10">
            <span className="loading loading-spinner text-secondary loading-xl"></span>
          </div>
        )}
        {error && <ErrorAlert error={error} />}

        {!isLoading && !error && products.length > 0 && (
          <Swiper
            modules={[Navigation]}
            spaceBetween={10}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation
            className="mt-4 px-4 container"
          >
            {products.map((product) => (
              <SwiperSlide
                key={product.id}
                className="flex justify-center mx-5 my-5"
              >
                <ProductItem key={product.id} product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        {!isLoading && !error && products.length === 0 && (
          <p className="text-center text-gray-100 mt-6">No Product Available</p>
        )}
      </div>
    </section>
  );
};

export default Product;
