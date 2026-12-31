import { useState } from "react";
import "./App.css";

function App() {
  const [source, setSource] = useState("English");
  const [target, setTarget] = useState("Kannada");
  const [message, setMessage] = useState("Hindi");
  const [chats, setChats] = useState([
    {
      type: "bot",
      text: "Hello! Welcome to AI Multilingual Translator. 🌐",
    },
    {
      type: "bot",
      text: "Enter your sentence and I will translate it for you."
    }
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userText = message.trim();

    setChats(old => [...old, { type: "user", text: userText }]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: userText,
          source,
          target
        })
      });

      const responseText = await response.text();

if (!responseText) {
  throw new Error("Backend returned an empty response.");
}

const data = JSON.parse(responseText);

      if (!response.ok) {
        throw new Error(data.error || "Translation failed");
      }

      setChats(old => [
        ...old,
        { type: "bot", text: data.translatedText }
      ]);
    } catch (error) {
      setChats(old => [
        ...old,
        { type: "bot", text: error.message }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setChats([
      { type: "bot", text: "Chat cleared! Enter a new sentence." }
    ]);
  }

  return (
    <div className="page">
      <div className="chat-container">
        <header>
          <h1>🌐 AI Translator Chatbot</h1>
          <p>Kannada • English • Hindi</p>
        </header>

        <div className="languages">
          <div>
            <label>Translate From</label>
            <select value={source} onChange={e => setSource(e.target.value)}>
              <option>English</option>
              <option>Kannada</option>
              <option>Hindi</option>
            </select>
          </div>

          <div>
            <label>Translate To</label>
            <select value={target} onChange={e => setTarget(e.target.value)}>
              <option>Kannada</option>
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>

        <div className="chat-box">
          {chats.map((chat, index) => (
            <div key={index} className={`message ${chat.type}`}>
              <strong>{chat.type === "bot" ? "Translator Bot" : "You"}</strong>
              <p>{chat.text}</p>
              {chat.type === "bot" && index > 1 && (
                <button onClick={() => navigator.clipboard.writeText(chat.text)}>
                  Copy
                </button>
              )}
            </div>
          ))}

          {loading && <p className="loading">Translating...</p>}
        </div>

        <div className="input-area">
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Type your message here..."
          />
          <button onClick={sendMessage} disabled={loading}>
            Send
          </button>
        </div>

        <button className="clear" onClick={clearChat}>
          Clear Chat
        </button>
      </div>
    </div>
  );
}

export default App;