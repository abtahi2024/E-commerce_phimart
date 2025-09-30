import React, { useEffect, useState } from "react";
import apiClient from "../services/api-client";

const useFetchProducts = (
  currentPage,
  PricePage,
  selectedCategory,
  searchQuery,
  sortOrder
) => {
  const [products, setPorducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const url = `/products/?price__gt=${PricePage[0]}&price__lt=${PricePage[1]}&page=${currentPage}&category_id=${selectedCategory}&search=${searchQuery}&ordering=${sortOrder}`;
      try {
        const response = await apiClient.get(url);
        const data = await response.data;
        setPorducts(data.results);
        setTotalPages(Math.ceil(data.count / data.results.length));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage, PricePage, selectedCategory, searchQuery, sortOrder]);
  return { products, loading, totalPages };
};

export default useFetchProducts;
