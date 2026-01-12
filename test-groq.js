import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const run = async () => {
  const res = await client.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [{ role: "user", content: "Dis-moi bonjour en JSON" }],
  });

  console.log(res.choices[0].message.content);
};

run();
