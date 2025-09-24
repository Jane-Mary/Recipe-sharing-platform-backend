import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: {type: String,required: true, trim: true},
    ingredients: {type: [String],required: true},
    steps: { type: [String],required: true },
    cookingTime: {
      type: Number, // in minutes
      required: true,
    },
    category: {
      type: String, // e.g., Italian, Asian, etc.
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },
    ratings: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        rating: { type: Number, min: 1, max: 5 },
      },
    ],
    imageUrl: {
      type: String, // store image link or file path
      default: "",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;
