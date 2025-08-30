import asyncHandler from "express-async-handler";
import { Category } from "../model/Category.js";

//  desc    Create new category
//  route   POST /api/category
export const CreateCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(403).json({ message: "please enter name" });
  }
  const NewCategory = await Category.create({
    name: name.trim().toLowerCase(),
  });
  res.status(201).json({ message: "created category success", NewCategory });
});

//  desc    Get all categories
//  route   GET /api/category
export const GetCategory = asyncHandler(async (req, res) => {
  const category = await Category.find();
  if (category.length === 0) {
    return res.status(404).json({ message: "No categories found" });
  }
  res.status(200).json({ message: "find category successful", category });
});

//  desc    Delete category by ID
//  route   DELETE /api/category/:categoryId
export const DeleteCategory = asyncHandler(async (req, res) => {
  const { categoryId } = req.params;
  const category = await Category.findById(categoryId);
  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  const deletedCategory = await Category.findByIdAndDelete(categoryId);
  res.status(200).json({ message: "Deleted successfully", deletedCategory });
});

//  desc    Update category by ID
//  route   PUT /api/category/:categoryId
export const UpdateCategory = asyncHandler(async (req, res) => {
  const { categoryId } = req.params;
  const { name } = req.body;

  const category = await Category.findById(categoryId);
  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  const updated = await Category.findByIdAndUpdate(
    categoryId,
    { name: name.trim().toLowerCase() },
    { new: true }
  );

  res.status(200).json({ message: "Update success", updated });
});
