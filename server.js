import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import aiRoutes from "./routes/aiRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("Backend opérationnel !");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Clé OpenAI chargée ? ", process.env.OPENAI_API_KEY ? "OUI" : "NON");
  console.log("Backend lancé sur le port " + PORT);
});
