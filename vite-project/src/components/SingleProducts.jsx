import React from "react";
import { Link } from "react-router-dom";

const SingleProducts = ({ image, title, price, description, id }) => {
  return (
    <div className="col">
      <div>{id}</div>
      <div className="card">
        <Link to={`/ProductDetails/${id}`}>
          <img src={image} className="card-img-top" alt={title} />
        </Link>
        <div className="card-body">
          <h5 className="card-title text-danger">{title}</h5>
          <p>${price}</p>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default SingleProducts;
