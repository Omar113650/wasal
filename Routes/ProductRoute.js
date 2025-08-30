import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  AddLoveProduct,
  getProductsByCategory,
} from "../Controller/ProductsController.js";

import { VerifyToken, VerifyTokenAdmin } from "../Middleware/VerifyToken.js";
import { ValidatedID } from "../Middleware/validateId.js";
import upload from "../utils/upload.js";

const router = express.Router();

router.post(
  "/AddProduct",
  VerifyTokenAdmin,
  upload.single("image"),
  createProduct
);

router.get("/get-product", VerifyToken, getAllProducts);

router.get("/get-product/:id", VerifyToken, ValidatedID, getProductById);

router.put(
  "/update-product/:id",
  VerifyTokenAdmin,
  ValidatedID,
  upload.single("image"),
  updateProduct
);

router.delete(
  "/delete-Product/:id",
  VerifyTokenAdmin,
  ValidatedID,
  deleteProduct
);

router.post("/love/:id", VerifyToken, ValidatedID, AddLoveProduct);

router.get(
  "/category/:categoryId",
  VerifyToken,
  ValidatedID,
  getProductsByCategory
);

export default router;
