import asyncHandler from "express-async-handler";
import { ApplicationFrom } from "../model/ApplicationFrom.js";
import {
  cloudinaryUploadImage,
  cloudinaryRemoveImage,
} from "../utils/Cloudinary.js";
import { LoveCart } from "../model/Love.js";

// @desc   Create ApplicationFrom
// @route  POST /api/ApplicationFrom
export const CreateApplicationFrom = asyncHandler(async (req, res) => {
  const {
    FullName,
    Phone,
    Age,
    Email,
    Gender,
    Address,
    YearOfExperience,
    JobTitle,
  } = req.body;

  if (!req.file) {
    return res.status(400).json({ message: "No image provided" });
  }

  const result = await cloudinaryUploadImage(req.file.buffer);
  if (!result?.secure_url) {
    return res.status(500).json({ message: "Image upload to cloud failed" });
  }

  const NewPlumber = await ApplicationFrom.create({
    FullName,
    Phone,
    Age,
    Email,
    Gender,
    Address,
    YearOfExperience,
    JobTitle,

    Image: {
      url: result.secure_url,
      publicId: result.public_id,
    },
  });

  res.status(201).json({
    message: "ApplicationFrom  created successfully",
    Plumber: NewPlumber,
  });
});

// @desc   Get All ApplicationFrom (search, filter, sort, pagination)
// @route  GET /api/ApplicationFrom
export const getAllApplicationFrom = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    sort = "-createdAt",
    keyword,
    Gender,
    minPrice,
    maxPrice,
    fields,
  } = req.query;

  let query = {};
  if (keyword) {
    query.FullName = { $regex: keyword, $options: "i" };
  }

  if (Gender) query.Gender = Gender;

  if (minPrice || maxPrice) {
    query.Price = {};
    if (minPrice) query.Price.$gte = Number(minPrice);
    if (maxPrice) query.Price.$lte = Number(maxPrice);
  }

  const skip = (page - 1) * limit;

  let sortOption = sort.split(",").join(" ");

  let selectFields = fields ? fields.split(",").join(" ") : "";

  const AppFrom = await ApplicationFrom.find(query)
    .select(selectFields)
    .sort(sortOption)
    .skip(Number(skip))
    .limit(Number(limit));

  const total = await ApplicationFrom.countDocuments(query);

  res.status(200).json({
    success: true,
    total,
    count: AppFrom.length,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      hasNextPage: Number(page) < Math.ceil(total / limit),
      hasPrevPage: Number(page) > 1,
    },
    AppFrom,
  });
});

// @desc   Get ApplicationFrom by ID
// @route  GET /api/ApplicationFrom/:id
export const getApplicationFromById = asyncHandler(async (req, res) => {
  const AppFrom = await ApplicationFrom.findById(req.params.id);
  if (!AppFrom) {
    return res.status(404).json({ message: "ApplicationFrom not found" });
  }
  res.status(200).json(AppFrom);
});

//  desc    Update ApplicationFrom
//  route   PUT /api/ApplicationFrom/:id
export const updateApplicationFrom = asyncHandler(async (req, res) => {
  const {
    FullName,
    Phone,
    Age,
    Email,
    Gender,
    Address,
    YearOfExperience,
    JobTitle,
  } = req.body;
  const { id } = req.params;

  const App = await ApplicationFrom.findById(id);
  if (!App) {
    return res.status(404).json({ message: "ApplicationFrom not found" });
  }

  let imageUpdate = ApplicationFrom.Image;

  if (req.file) {
    if (ApplicationFrom.Image?.publicId) {
      await cloudinaryRemoveImage(ApplicationFrom.Image.publicId);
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
  product.FullName = FullName;
  product.Phone = Phone;
  product.Age = Age;
  product.Email = Email;
  product.Gender = Gender;
  product.Address = Address;
  product.YearOfExperience = YearOfExperience;
  product.JobTitle = JobTitle;
  product.Image = imageUpdate;

  const updatedApplicationFrom = await ApplicationFrom.save();

  res
    .status(200)
    .json({ message: "ApplicationFrom updated", item: updatedApplicationFrom });
});

//  desc    Delete ApplicationFrom
//  route   DELETE /api/ApplicationFrom/:id
export const deleteApplicationFrom = asyncHandler(async (req, res) => {
  const App = await ApplicationFrom.findById(req.params.id);
  if (!App) {
    return res.status(404).json({ message: "ApplicationFrom not found" });
  }

  if (ApplicationFrom.Image?.publicId) {
    await cloudinaryRemoveImage(ApplicationFrom.Image.publicId);
  }

  await ApplicationFrom.deleteOne();
  res.status(200).json({ message: "ApplicationFrom deleted" });
});

//  desc    Accept Plumber
//  route   POST /api/ApplicationFrom/:id/accept
export const AcceptPlumber = asyncHandler(async (req, res) => {
  const { id } = req.params; // ApplicationFrom ID
  const userId = req.user._id;
  const data = req.body;

  const App_Find = await ApplicationFrom.findById(id);
  if (!App_Find) {
    return res.status(404).json({ message: "ApplicationFrom not found" });
  }
  const love = await LoveCart.create({
    ...data,
    ApplicationFrom: id,
    user: userId,
  });

  res.status(201).json({
    message: "ApplicationFrom accepted and added to love successfully",
    data: love,
  });
});
