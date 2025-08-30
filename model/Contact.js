import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  Email: {
    type: String,
    required: true,
    unique: true,
    minlength: 5,
    maxlength: 50,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
  },

  ContactNumber: {
    type: String,
    required: true,
    unique: true,
    minlength: 10,
    maxlength: 15,
    match: [/^[0-9]+$/, "Contact number must contain only digits"],
  },
  UserName: {
    type: String,
    required: true,
    unique: true,
    minlength: 5,
    maxlength: 10,
  },
  Message: {
    type: String,
    required: true,
    minlength: 6,
    maxlength: 200,
  },

  timestamp: { type: Date, default: Date.now },
});

export const Contact = mongoose.model("Contact", contactSchema);
