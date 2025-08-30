import asyncHandler from "express-async-handler";
import { Product } from "../model/Product.js";
import {
  cloudinaryUploadImage,
  cloudinaryRemoveImage,
} from "../utils/Cloudinary.js";
import { LoveCart } from "../model/Love.js";
import { Category } from "../model/Category.js";

// @desc   Create Product
// @route  POST /api/Product
// @access Admin
export const createProduct = asyncHandler(async (req, res) => {
  const { title, description, Price, Discount, categoryId, status } = req.body;

  if (!title || !Price || !categoryId) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  if (!req.file) {
    return res.status(400).json({ message: "No image provided" });
  }

  const categoryExists = await Category.findById(categoryId);
  if (!categoryExists) {
    return res.status(404).json({ message: "Category not found" });
  }
  const result = await cloudinaryUploadImage(req.file.buffer);
  if (!result?.secure_url) {
    return res.status(500).json({ message: "Image upload to cloud failed" });
  }

  const NewItem = await Product.create({
    title,
    description,
    Price,
    Discount,
    categoryId,
    status,

    Image: {
      url: result.secure_url,
      publicId: result.public_id,
    },
  });

  res.status(201).json({
    message: "Product item created successfully",
    item: NewItem,
  });
});

// @desc   Get All Products (search, filter, sort, pagination)
// @route  GET /api/Product
// @access Public
export const getAllProducts = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    sort = "-createdAt",
    keyword,
    status,
    category,
    type,
    stockStatus,
    minPrice,
    maxPrice,
    fields,
  } = req.query;

  let query = {};

  if (keyword) {
    query.title = { $regex: keyword, $options: "i" };
  }

  if (status) query.status = status;
  if (category) query.category = category;
  if (type) query.type = type;
  if (stockStatus) query.stockStatus = stockStatus;

  if (minPrice || maxPrice) {
    query.Price = {};
    if (minPrice) query.Price.$gte = Number(minPrice);
    if (maxPrice) query.Price.$lte = Number(maxPrice);
  }

  const skip = (page - 1) * limit;

  const sortOption = sort.split(",").join(" ");

  const selectFields = fields ? fields.split(",").join(" ") : "";

  const products = await Product.find(query)
    .select(selectFields)
    .sort(sortOption)
    .skip(Number(skip))
    .limit(Number(limit));

  const total = await Product.countDocuments(query);

  res.status(200).json({
    success: true,
    total,
    count: products.length,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      hasNextPage: Number(page) < Math.ceil(total / limit),
      hasPrevPage: Number(page) > 1,
    },
    products,
  });
});

// @desc   Get Product by ID
// @route  GET /api/Product/:id
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
});

// @desc   Update Product
// @route  PUT /api/Product/:id
// @access Admin
export const updateProduct = asyncHandler(async (req, res) => {
  const { title, description, Price, status, Discount } = req.body;
  const { id } = req.params;

  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  let imageUpdate = product.Image;

  if (req.file) {
    if (product.Image?.publicId) {
      await cloudinaryRemoveImage(product.Image.publicId);
    }

    const uploaded = await cloudinaryUploadImage(req.file.buffer);
    if (!uploaded?.secure_url) {
      return res.status(500).json({ message: "Image upload failed" });
    }

    imageUpdate = {
      url: uploaded.secure_url,
      publicId: uploaded.public_id,
    };
  }

  product.title = title;
  product.description = description;
  product.Price = Price;
  product.status = status;
  product.Image = imageUpdate;
  Discount;
  status;

  const updatedProduct = await product.save();

  res.status(200).json({ message: "Product updated", item: updatedProduct });
});

// @desc   Delete Product
// @route  DELETE /api/Product/:id
// @access Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (product.Image?.publicId) {
    await cloudinaryRemoveImage(product.Image.publicId);
  }

  await product.deleteOne();
  res.status(200).json({ message: "Product deleted" });
});

// @desc   Add Love Product
// @route  POST /api/Product/:id/love
// @access Public
export const AddLoveProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const love = await LoveCart.create({
    product: id,
    user: req.user._id,
  });

  res.status(201).json({ message: "Product loved", data: love });
});

// @desc    getProductsByCategory
// @route  POST /api/Product
export const getProductsByCategory = asyncHandler(async (req, res) => {
  const { categoryId } = req.params;

  const categoryExists = await Category.findById(categoryId);
  if (!categoryExists) {
    return res.status(404).json({ message: "Category not found" });
  }

  const products = await Product.find({ category: categoryId });
  res.status(200).json(products);
});
