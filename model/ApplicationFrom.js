import mongoose from "mongoose";

const ApplicationFromSchema = new mongoose.Schema(
  {
    Image: {
      type: Object,
      default: {
        url: "",
        publicId: null,
      },
    },

    FullName: { type: String, required: true },
    Phone: { type: String },
    Age: { type: Number, required: true },
    Email: { type: String, required: true },
    Gender: { type: String, enum: ["Female", "Male"] },
    Address: { type: String, required: true },
    YearOfExperience: { type: Number, required: true },
    JobTitle: { type: String, required: true },
  },
  { timestamps: true }
);

export const ApplicationFrom = mongoose.model(
  "ApplicationFrom",
  ApplicationFromSchema
);
