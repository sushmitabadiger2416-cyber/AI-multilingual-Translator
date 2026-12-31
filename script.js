async function translateMessage(text, source, target) {
  try {
    const response = await fetch("http://localhost:5000/api/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: text,
        source: source,
        target: target
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Translation failed");
    }

    return data.translatedText;

  } catch (error) {
    console.error("Translation error:", error);
    return "Translation failed. Please try again.";
  }
}