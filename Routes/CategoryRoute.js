import express from "express";
import {
  CreateCategory,
  GetCategory,
  DeleteCategory,
  UpdateCategory,
} from "../Controller/CategoryControllers.js";
import { VerifyTokenAdmin } from "../Middleware/VerifyToken.js";
import { ValidatedID } from "../Middleware/validateId.js";
const router = express.Router();

router.post("/create-category", VerifyTokenAdmin, CreateCategory);

router.get("/get-category", VerifyTokenAdmin, GetCategory);

router.delete(
  "/delete-category/:categoryId",
  VerifyTokenAdmin,
  ValidatedID,
  DeleteCategory
);

router.put(
  "/update-category/:categoryId",
  VerifyTokenAdmin,
  ValidatedID,
  UpdateCategory
);

export default router;
