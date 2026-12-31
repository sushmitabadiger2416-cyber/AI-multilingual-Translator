const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const languages = {
  English: "en",
  Kannada: "kn",
  Hindi: "hi"
};

app.post("/api/translate", async (req, res) => {
  try {
    const { text, source, target } = req.body;

    if (!text || !languages[source] || !languages[target]) {
      return res.status(400).json({
        error: "Please enter text and select valid languages."
      });
    }

    if (source === target) {
      return res.json({ translatedText: text });
    }

    const params = new URLSearchParams({
      q: text,
      langpair: `${languages[source]}|${languages[target]}`
    });

    const response = await fetch(
      `https://api.mymemory.translated.net/get?${params}`
    );

    if (!response.ok) {
      throw new Error("Translation service unavailable");
    }

    const data = await response.json();

    if (data.responseStatus !== 200) {
      throw new Error(data.responseDetails || "Translation failed");
    }

    res.json({
      translatedText: data.responseData.translatedText
    });

  } catch (error) {
    res.status(500).json({
      error: "Translation failed. Please try again."
    });
  }
});

app.listen(5000, () => {
  console.log("Translator backend running on port 5000");
});