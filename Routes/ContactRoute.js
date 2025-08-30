import express from "express";
import {
  CreateMessage,
  GetAllMessages,
  GetMessageById,
  UpdateMessage,
  DeleteMessage,
} from "../Controller/ContactController.js";
import { VerifyToken, VerifyTokenAdmin } from "../Middleware/VerifyToken.js";
import { ValidatedID } from "../Middleware/validateId.js";
const router = express.Router();

router.post("/create-message", VerifyToken, CreateMessage);

router.get("/get-all-messages", VerifyTokenAdmin, GetAllMessages);

router.get(
  "/get-messageById/:id",
  VerifyTokenAdmin,
  ValidatedID,
  GetMessageById
);

router.put("/update-message/:id", VerifyToken, ValidatedID, UpdateMessage);

router.delete("/delete-message/:id", VerifyToken, ValidatedID, DeleteMessage);

export default router;
