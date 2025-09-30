import React from "react";
import defaultImage from "../../assets/images/default_product.jpg"
const ProductItem = ({product}) => {
  return (
    <div className="card bg-base-100 w-96 shadow-2xl p-4 md:p-4">
      <figure>
        <img
          src={product.images.length>0?product.images[0].image:defaultImage}
          alt="#"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{product.name}</h2>
        <h3 className="font-bold text-xl text-pink-500">${product.price}</h3>
        <p>
         {product.description}
        </p>
        <div className="card-actions">
          <button className="btn btn-neutral">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
