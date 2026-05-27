import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductUser = () => {
  const [prdt, setPrdt] = useState([]);
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      setPrdt(res.data);
    });
  }, [prdt]);
  return (
    <div>
      {prdt.map((item) => {
        return (
          <div key={item.id}>
            <div>{item.id}</div>
            <Link to={`/singleproduct/${item.id}`}>
              <img
                src={item.image}
                alt={item.title}
                style={{ width: "100px", height: "100px", cursor: "pointer" }}
              />
            </Link>
            <div>{item.title}</div>
            <div>{item.price}</div>
            <hr></hr>
          </div>
        );
      })}
    </div>
  );
};

export default ProductUser;
