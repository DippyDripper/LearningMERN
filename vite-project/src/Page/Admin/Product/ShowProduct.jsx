import axios from "axios";
import React, { useEffect, useState } from "react";

const ShowProduct = () => {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/product/productget")
      .then((res) => setProduct(res.data.getproduct))
      .catch((err) => console.log(err.message));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await axios.delete(`http://localhost:3000/product/productdelete/${id}`);
      setProduct(product.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed", err.message);
    }
  };

  if (product.length === 0) return <p>No products found.</p>;

  return (
    <div>
      <h3>Product List</h3>
      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Description</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {product.map((item) => (
            <tr key={item._id}>
              <td>{item._id}</td>
              <td>{item.product_name}</td>
              <td>{item.product_price}</td>
              <td>{item.category?.category_name || "N/A"}</td>
              <td>{item.product_description}</td>
              <td>
                {item.product_image ? (
                  <img
                    src={item.product_image}
                    alt="product"
                    width="60"
                    height="60"
                  />
                ) : (
                  "No image"
                )}
              </td>
              <td>
                <button>Edit</button>
                <button onClick={() => handleDelete(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShowProduct;
