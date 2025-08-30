import express from "express";
import {
  CreateApplicationFrom,
  getAllApplicationFrom,
  getApplicationFromById,
  updateApplicationFrom,
  deleteApplicationFrom,
  AcceptPlumber,
} from "../Controller/ApplicationFromController.js";
import { VerifyToken, VerifyTokenAdmin } from "../Middleware/VerifyToken.js";
import { ValidatedID } from "../Middleware/validateId.js";
import upload from "../utils/upload.js";
const router = express.Router();

router.post(
  "/create-application-from",
  VerifyToken,
  upload.single("image"),
  CreateApplicationFrom
);

router.get("/get-all-application", VerifyTokenAdmin, getAllApplicationFrom);

router.get(
  "/get-application/:id",
  VerifyTokenAdmin,
  ValidatedID,
  getApplicationFromById
);

router.put(
  "/update-application/:id",
  VerifyToken,
  ValidatedID,
  upload.single("image"),
  updateApplicationFrom
);

router.delete("/delete-application/:id", ValidatedID, deleteApplicationFrom);

router.post("/:id/accept", VerifyToken, AcceptPlumber);

export default router;
