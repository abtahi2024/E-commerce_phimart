import React from "react";

const Pagination = ({ totalPages, currentPage, handlePageChange }) => {
  return (
    <div className=" flex justify-center mb-6">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          type="button"
          key={i}
          className={`mx-1 px-3 py-1 rounded ${
            currentPage === i + 1 ? "bg-secondary text-white" : "bg-black text-white"
          }`}
          onClick={()=>handlePageChange(i+1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
