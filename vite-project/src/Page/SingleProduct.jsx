import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

const SingleProduct = () => {
  const params = useParams();
  const id = params.id;
  const [prdt, setPrdt] = useState({});
  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setPrdt(res.data));
  });
  return (
    <div>
      <div>
        <h2>Product Details</h2>
        <div>
          <strong>ID:</strong> {id}
        </div>
        <div>
          <strong>Title:</strong> {prdt.title}
        </div>
        <div>
          <strong>Price:</strong> ${prdt.price}
        </div>
        <img
          src={prdt.image}
          alt={prdt.title}
          style={{ width: "200px", height: "200px" }}
        />
      </div>
    </div>
  );
};

export default SingleProduct;
