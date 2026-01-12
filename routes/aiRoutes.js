import express from "express";
import { generateRecipe } from "../services/aiRecipeService.js";

const router = express.Router();

router.post("/recipes", async (req, res) => {
  try {
    const { ingredients, regime, maxTime } = req.body;

    if (!ingredients || !Array.isArray(ingredients)) {
      return res.status(400).json({ error: "Liste d'ingrédients invalide." });
    }

    const recette = await generateRecipe({ ingredients, regime, maxTime });

    res.json(recette);
  } catch (err) {
    console.error("Erreur IA :", err);
    res.status(500).json({ error: "Impossible de générer la recette." });
  }
});

export default router;
