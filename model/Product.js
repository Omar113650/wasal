import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    Image: {
      type: Object,
      default: {
        url: "",
        publicId: null,
      },
    },
    title: { 
      type: String, 
      required: true, 
      trim: true 
    },
    description: { 
      type: String, 
      default: "" 
    },
    Price: { 
      type: Number, 
      required: true, 
      min: 0 
    },
    Discount: { 
      type: Number, 
      required: true, 
      min: 0, 
      max: 100 
    },
    status: {
      type: String,
      enum: ["In Stock", "Out Of Stock"],
      default: "In Stock",
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
