import React, { useState, useEffect } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    product_name: "",
    product_price: "",
    product_description: "",
    product_image: "",
    category: "",
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/cat/getCategory")
      .then((res) => {
        if (Array.isArray(res.data.categories)) {
          setCategories(res.data.categories);
        } else {
          setCategories([]);
          console.error("Invalid category response:", res.data);
        }
      })
      .catch((err) => console.log("Error fetching categories:", err.message));
  }, []);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/product/productadd");
      alert("Product added successfully!");
      setProduct({
        product_name: "",
        product_price: "",
        product_description: "",
        product_image: "",
        category: "",
      });
    } catch (err) {
      console.error("Failed to add product:", err.message);
      alert("Failed to add product.");
    }
  };

  return (
    <div className="container mt-4">
      <form onSubmit={handleSubmit}>
        <h1 className="h3 mb-3 fw-bold">Add Product</h1>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="product_name"
            name="product_name"
            placeholder="Enter product name"
            value={product.product_name}
            onChange={handleChange}
            required
          />
          <label htmlFor="product_name">Product Name</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="number"
            className="form-control"
            id="product_price"
            name="product_price"
            placeholder="Enter product price"
            value={product.product_price}
            onChange={handleChange}
            required
          />
          <label htmlFor="product_price">Product Price</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="product_description"
            name="product_description"
            placeholder="Enter product description"
            value={product.product_description}
            onChange={handleChange}
          />
          <label htmlFor="product_description">Product Description</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="product_image"
            name="product_image"
            placeholder="Enter image URL"
            value={product.product_image}
            onChange={handleChange}
          />
          <label htmlFor="product_image">Product Image</label>
        </div>

        <div className="form-floating mb-3">
          <select
            className="form-select"
            id="category"
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat._id || ""}>
                {cat.category_name || "Unnamed Category"}
              </option>
            ))}
          </select>

          <label htmlFor="category">Category</label>
        </div>

        <button className="btn btn-primary w-100 py-2" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
