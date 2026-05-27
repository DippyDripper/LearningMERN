import React from "react";
import axios from "axios";
import { useState } from "react";
const AddCategory = () => {
  const [category, setCategory] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:3000/cat/categoryadd`, {
        category_name: category,
      });
      setCategory("");
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1 className="h3 mb-3 fw-normal">Add category</h1>{" "}
        <div className="form-floating">
          {" "}
          <input
            type="text"
            className="form-control"
            id="floatingInput"
            placeholder="please enter category name"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
            }}
          />{" "}
          <label htmlFor="floatingInput">Category Name</label>{" "}
        </div>{" "}
        <button className="btn btn-primary w-100 py-2" type="submit">
          Submit
        </button>{" "}
      </form>
    </div>
  );
};

export default AddCategory;
