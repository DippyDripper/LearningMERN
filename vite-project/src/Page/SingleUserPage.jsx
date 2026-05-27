import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

const SingleUserPage = () => {
  const params = useParams();
  const id = params.id;
  const [user, setUser] = useState({});

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data));
  });
  return (
    <div>
      <div>{id}</div>
      <div>{user.name}</div>
      <div>{user.phone}</div>
    </div>
  );
};

export default SingleUserPage;
