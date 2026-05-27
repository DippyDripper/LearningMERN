import axios from "axios";
import React, { useEffect, useState } from "react";
import SingleProducts from "../components/SingleProducts";

const Products = () => {
  const [prdt, setPrdt] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products/")
      .then((res) => setPrdt(res.data));
  }, [prdt]);

  return (
    <div className="row">
      {prdt.map((item) => (
        <SingleProducts
          key={item.id}
          image={item.image}
          title={item.title}
          price={item.price}
          description={item.description}
          id={item.id}
        />
      ))}
    </div>
  );
};

export default Products;
