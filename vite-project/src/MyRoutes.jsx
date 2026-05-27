import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Page/Home";
import About from "./Page/About";
import UseState from "./Page/UseState";
import UseEffect from "./Page/UseEffect";
import MyPost from "./Page/MyPost";
import SingleUserPage from "./Page/SingleUserPage";
import ProductUser from "./Page/ProductUser";
import SingleProduct from "./Page/SingleProduct";
import Products from "./Page/Products";
import SingleProducts from "./components/SingleProducts";
import ProductDetails from "./Page/ProductDetails";
import AddCategory from "./Page/Admin/Category/AddCategory";
import ShowCategory from "./Page/Admin/Category/ShowCategory";
import EditCategory from "./Page/Admin/Category/EditCategory";
import AddProduct from "./Page/Admin/Product/AddProduct";
import ShowProduct from "./Page/Admin/Product/ShowProduct";

const MyRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/nav" element={<Navbar />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/foot" element={<Footer />} />
          <Route path="/usestate" element={<UseState />} />
          <Route path="/mypost" element={<MyPost />} />
          <Route path="/useeffect" element={<UseEffect />} />
          <Route path="/singleuser/:id" element={<SingleUserPage />} />
          <Route path="/useproduct" element={<ProductUser />} />
          <Route path="/singleproduct/:id" element={<SingleProduct />} />
          <Route path="/productuse" element={<Products />} />
          <Route path="/productdetails/:id" element={<ProductDetails />} />
          <Route path="/category/addcategory" element={<AddCategory />} />
          <Route path="/category/showcategory" element={<ShowCategory />} />
          <Route path="/category/editcategory/:id" element={<EditCategory />} />
          <Route path="/product/addproduct" element={<AddProduct />} />
          <Route path="/product/showproduct" element={<ShowProduct />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default MyRoutes;
