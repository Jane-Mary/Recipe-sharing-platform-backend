import express from "express";
import {
  addRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
} from "../controllers/recipeController.js";

const router = express.Router();

// Public routes
router.get("/", getAllRecipes);           // GET all recipes
router.get("/:id", getRecipeById);        // GET single recipe

// Protected routes (require JWT)
router.post("/", addRecipe);        // ADD recipe
router.put("/:id", updateRecipe);   // UPDATE recipe
router.delete("/:id", deleteRecipe); // DELETE recipe

export default router;
