import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const EditCategory = () => {
  const { id } = useParams();

  const [category, setcategory] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:3000/cat/getcategorybyid/${id}`)
      .then((res) => {
        setcategory(res.data.category.category_name);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, [id]);

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:3000/cat/updatecategorybyid/${id}`, {
        category_name: category,
      });
      alert("Category updated successfully");
    } catch (err) {
      console.log(e.message);
    }
  };

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <h1 className="h3 mb-3 fw-normal">Edit Category</h1>
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id="floatingInput"
            placeholder="Please enter category name"
            value={category.category_name}
            onChange={(e) => setcategory(e.target.value)}
            required
          />
          <label htmlFor="floatingInput">Category Name</label>
        </div>
        <button className="btn btn-primary w-100 py-2 mt-3" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default EditCategory;
