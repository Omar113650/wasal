import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 50,
      enum: ["plain", "patterned"],
    },
  },
  { timestamps: true }
);

export const Category = mongoose.model("Category", CategorySchema);
