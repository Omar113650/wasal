import AsyncHandler from "express-async-handler";
import { Contact } from "../model/Contact.js";

// desc    Create a new message
// route   POST /api/contact
export const CreateMessage = AsyncHandler(async (req, res) => {
  const { Email, ContactNumber, UserName, Message } = req.body;

  if (!Email || !ContactNumber || !UserName || !Message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const contact = await Contact.create({
    Email,
    ContactNumber,
    UserName,
    Message,
  });

  res.status(201).json({
    success: true,
    message: "Message created successfully",
    data: contact,
  });
});
//  desc    Get all messages
//  route   GET /api/contact
export const GetAllMessages = AsyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    count: contacts.length,
    data: contacts,
  });
});
// desc    GetMessageById
// route   GET /api/contact
export const GetMessageById = AsyncHandler(async (req, res) => {
  const { id } = req.params;
  const contact = await Contact.findById(id);

  if (!contact) {
    return res.status(404).json({ message: "Message not found" });
  }

  res.status(200).json({
    success: true,
    data: contact,
  });
});

// desc    UpdateMessage
// route   PUT /api/contact
export const UpdateMessage = AsyncHandler(async (req, res) => {
  const { id } = req.params;
  const { Email, ContactNumber, UserName, Message } = req.body;

  const contact = await Contact.findById(id);

  if (!contact) {
    return res.status(404).json({ message: "Message not found" });
  }

  contact.Email = Email;
  contact.ContactNumber = ContactNumber;
  contact.UserName = UserName;
  contact.Message = Message;

  const updatedContact = await contact.save();

  res.status(200).json({
    success: true,
    message: "Message updated successfully",
    data: updatedContact,
  });
});
// desc    DeleteMessage
// route   Delete /api/contact
export const DeleteMessage = AsyncHandler(async (req, res) => {
  const { id } = req.params;
  const contact = await Contact.findById(id);

  if (!contact) {
    return res.status(404).json({ message: "Message not found" });
  }

  await contact.deleteOne();

  res.status(200).json({
    success: true,
    message: "Message deleted successfully",
  });
});
