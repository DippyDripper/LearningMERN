import axios from "axios";
import React, { useState, useEffect } from "react";

const MyPost = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts").then((res) => {
      setPosts(res.data);
    });
  }, [posts]);

  return (
    <div>
      {posts.map((item) => {
        return (
          <div key={item.id}>
            <div>User ID: {item.userId}</div>
            <div>Post ID: {item.id}</div>
            <div>Title: {item.title}</div>
            <div>Body: {item.body}</div>
          </div>
        );
      })}
    </div>
  );
};

export default MyPost;
