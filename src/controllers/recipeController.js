import Recipe from "../Models/Recipe.js";

//  Add new recipe (protected)
export const addRecipe = async (req, res) => {
  try {
    const { title, ingredients, steps, cookingTime, category, difficulty, imageUrl } = req.body;

    const recipe = new Recipe({
      title,
      ingredients,
      steps,
      cookingTime,
      category,
      difficulty,
      imageUrl
    // createdBy: req.user.id, 
    // comes from JWT middleware
    });

    await recipe.save();

    res.status(201).json({ message: "Recipe created successfully", recipe });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  Get all recipes
export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().populate("createdBy", "username email");
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single recipe
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate("createdBy", "username email");
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  Update recipe (only creator can update)
export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });

    // check ownership
    if (recipe.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to update this recipe" });
    }

    Object.assign(recipe, req.body);
    await recipe.save();

    res.json({ message: "Recipe updated successfully", recipe });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  Delete recipe (only creator can delete)
export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });

    // check ownership
    if (recipe.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to delete this recipe" });
    }

    await recipe.deleteOne();
    res.json({ message: "Recipe deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
