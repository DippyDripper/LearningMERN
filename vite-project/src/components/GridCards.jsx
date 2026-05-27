import React, { useEffect, useState } from "react";
import SingeCard from "./SingeCard";
import axios from "axios";

const GridCards = () => {
  const [product, setproduct] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:3000/product/productget`)
      .then((res) => setproduct(res.data.getproduct))
      .catch((e) => console.log(e.message));
  }, []);
  return (
    <>
      <div className="row row-cols-1 row-cols-md-4 g-4">
        {product.map((item, key) => {
          return (
            <SingeCard
              key={key}
              name={item.product_name}
              desc={item.product_description}
              img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvkz-izWzypRNTDi7NPS6SXP9hSFKyrUQGpUyWdEoWQ3-oXa2COOPaQR4&s"
            />
          );
        })}
      </div>
    </>
  );
};

export default GridCards;
