import dotenv from "dotenv";
dotenv.config();
import Groq from "groq-sdk";

// Initialisation du client Groq
const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateRecipe({ ingredients, regime, maxTime }) {
  const prompt = `
Tu es un chef expert. Génère UNE SEULE recette complète et réaliste en JSON strict.

Ingrédients : ${ingredients.join(", ")}
Régime alimentaire : ${regime || "aucun"}
Temps maximal : ${maxTime || "non précisé"}

Réponds STRICTEMENT au format JSON suivant :

{
  "titre": "string",
  "description": "string",
  "tempsPreparation": number,
  "portions": number,
  "ingredients": [
    { "nom": "string", "quantite": "string" }
  ],
  "etapes": [
    "string"
  ]
}

Règles strictes :
- Répondre uniquement avec du JSON valide.
- Aucun texte avant ou après le JSON.
- Aucun markdown.
- Aucun commentaire.
- JSON pur uniquement.
  `;

  try {
    // Appel Groq
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    let text = response.choices[0].message.content;

    let cleaned = text
      .replace(/```json/gi, "")
      .replace(/```/gi, "")
      .replace(/`/g, "")               // enlève tous les ` résiduels
      .replace(/[\u200B-\u200D\uFEFF]/g, "") // enlève ZERO WIDTH SPACE, BOM
      .replace(/^\s+|\s+$/g, "")       // trim avancé
      .trim();

    console.log("=== JSON nettoyé ===");
    console.log(cleaned);

    // PARSING SÉCURISÉ
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      console.error("❌ JSON invalid après nettoyage :", cleaned);
      throw new Error("Réponse IA non valide.");
    }

    // 🔒 Structure sécurisée pour éviter tout crash frontend
    return {
      titre: parsed.titre || "Recette générée automatiquement",
      description: parsed.description || "",
      tempsPreparation: parsed.tempsPreparation || 0,
      portions: parsed.portions || 1,
      ingredients: Array.isArray(parsed.ingredients)
        ? parsed.ingredients
        : [],
      etapes: Array.isArray(parsed.etapes)
        ? parsed.etapes
        : [],
    };

  } catch (err) {
    console.error("❌ Erreur IA :", err);
    throw new Error("Impossible de générer la recette.");
  }
}
