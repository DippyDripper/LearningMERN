const express = require("express");
const {
  addCategory,
  getCategory,
  getCategoryById,
  deletebyid,
  updatebyid,
} = require("../controller/CatController");
const router = express.Router();
router.post("/categoryadd", addCategory);
router.get("/getcategory", getCategory);
router.get("/getcategorybyid/:id", getCategoryById);
router.delete("/deletecategorybyid/:id", deletebyid);
router.post("/updatecategorybyid/:id", updatebyid);

module.exports = router;
