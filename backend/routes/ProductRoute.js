const express = require("express");
const {
  addProduct,
  getProduct,
  deleteproductbyid,
  updateproductbyid,
  getProductByCategory,
} = require("../controller/ProductController");

const router = express.Router();

router.post("/productadd", addProduct);
router.get("/productget", getProduct);
router.delete("/productdelete/:id", deleteproductbyid);
router.post("/productupdate/:id", updateproductbyid);
router.get("/productbycategory/:id",getProductByCategory)
module.exports = router;
