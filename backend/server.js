import express from "express";
import cors from "cors";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/summarize", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "No text provided" });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an accessibility assistant helping people with ADHD. Summarize text in short bullet points."
        },
        {
          role: "user",
          content: text
        }
      ]
    });

    const summary = completion.choices[0].message.content;

    res.json({ summary });

  } catch (error) {
    console.error("Summarize error:", error);
    res.status(500).json({ error: "AI summarization failed" });
  }
});

app.post("/simplify", async (req, res) => {
  try {
    const { text } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
  {
    role: "system",
    content:
      "You rewrite complex text so it is easy to read for people with ADHD, dyslexia, and cognitive overload.",
  },
  {
    role: "user",
    content: `Rewrite the following text using:
• simple vocabulary
• short sentences
• clear structure

Text:
${text}`,
  },
],
    });

    const simplifiedText = completion.choices[0].message.content;

    res.json({ simplifiedText });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI simplification failed" });
  }
});

app.listen(5000, () => {
  console.log("AI backend running on http://localhost:5000");
});