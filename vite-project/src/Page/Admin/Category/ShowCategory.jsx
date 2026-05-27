import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const ShowCategory = () => {
  const [category, setCategory] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:3000/cat/getCategory`)
      .then((res) => setCategory(res.data.categories))
      .catch((err) => console.log(Error.message));
  }, []);
  const handledelete = async (id) => {
    await axios.delete(`http://localhost:3000/cat/deletecategorybyid/${id}`);
    setCategory(
      category.filter((c) => {
        c._id !== id;
      })
    );
  };
  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Category Name</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {category.map((item, key) => {
            return (
              <tr key={item.id}>
                <th scope="row">{item._id}</th>
                <td>{item.category_name}</td>
                <td>
                  <button>
                    <Link to={`/category/editcategory/${item._id}`}>Edit</Link>
                  </button>

                  <button
                    onClick={() => {
                      handledelete(item._id);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ShowCategory;
