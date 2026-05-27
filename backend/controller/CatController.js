const Category = require("../model/CategoryModel");

exports.addCategory = async (req, res) => {
  try {
    const { category_name } = req.body;
    const existingCategory = await Category.findOne({ category_name });

    if (existingCategory) {
      return res.status(409).json({ message: "Category already exists" });
    }

    const newCategory = new Category({ category_name });
    const savedCategory = await newCategory.save();

    return res.status(201).json({
      message: "Category added successfully",
      category: savedCategory,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

exports.getCategory = async (req, res) => {
  try {
    const categories = await Category.find();
    return res.status(200).json({
      message: "Categories fetched successfully",
      categories,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    return res.status(200).json({ message: "Category found", category });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

exports.deletebyid = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);
    if (!deletedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }
    return res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

exports.updatebyid = async (req, res) => {
  try {
    const { category_name } = req.body;
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { category_name },
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }

    return res.status(200).json({
      message: "Category updated successfully",
      category: updatedCategory,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};
