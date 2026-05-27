import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const UseEffect = () => {
  const [user, setUser] = useState([]);
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
      setUser(res.data);
    });
  }, [user]);

  return (
    <div>
      {user.map((item) => {
        return (
          <div key={item.id}>
            <div>{item.id}</div>
            <Link to={`/singleuser/${item.id}`}>
              <div>{item.name}</div>
            </Link>
            <div>{item.email}</div>
            <div>{item.address.geo.lat}</div>
            <hr />
          </div>
        );
      })}
    </div>
  );
};
export default UseEffect;
