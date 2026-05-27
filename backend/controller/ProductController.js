const Product = require("../model/ProductModel");
const Category = require("../model/CategoryModel");
exports.addProduct = async (req, res) => {
  let product = new Product({
    product_name: req.body.product_name,
    product_price: req.body.product_price,
    product_image: req.body.product_image,
    product_description: req.body.product_description,
    category: req.body.category,
  });

  product = await product.save();

  if (!product) {
    return res.status(500).json({ message: "Product couldn't be added" });
  } else {
    res.status(200).json({
      message: "Product added successfully",
      product: product,
    });
  }
};
exports.getProduct = async (req, res) => {
  try {
    const getproduct = await Product.find().populate(
      "category",
      "category_name"
    );
    return res.status(200).json({
      message: "product fetched successfully",
      getproduct,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};
exports.deleteproductbyid = async (req, res) => {
  try {
    const deletedproduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedproduct) {
      return res.status(404).json({ message: "product not found" });
    }
    return res.status(200).json({ message: "product deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};
exports.updateproductbyid = async (req, res) => {
  try {
    const updatedproduct = await Product.findByIdAndUpdate(req.params.id, {
      product_name: req.body.product_name,
      product_price: req.body.product_price,
      product_image: req.body.product_image,
      product_description: req.body.product_description,
    });

    if (!updatedproduct) {
      return res.status(404).json({ message: "product not found" });
    }

    return res.status(200).json({
      message: "product updated successfully",
      category: updatedproduct,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

exports.getProductByCategory = async (req, res) => {
  let category = await Category.findById(req.params.id);
  if (!category) {
    res.status(201).json({ message: "category not found" });
  } else {
    let product = await Product.find({ category: req.params.id });
    if (product.length == 0) {
      res.status(201).json({ message: "product not categorized" });
    } else {
      res.status(200).json({ message: "Product Found", product });
    }
  }
};
