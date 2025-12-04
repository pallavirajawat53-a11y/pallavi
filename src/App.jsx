import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [lang, setLang] = useState("hi");

  const translate = async () => {
    if (!text.trim()) {
      setOutput("⚠ Please enter text first.");
      return;
    }

    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${text}&langpair=en|${lang}`
    );
    const data = await res.json();
    
    setOutput(data.responseData.translatedText);
  };

  return (
    <div className="container">
      <h1>🌍 PRO Translator</h1>

      <textarea
        placeholder="Enter text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select value={lang} onChange={(e) => setLang(e.target.value)}>
        <option value="hi">Hindi</option>
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
        <option value="ar">Arabic</option>
        <option value="ja">Japanese</option>
      </select>

      <button onClick={translate}>Translate</button>

      <div className="output">
        {output}
      </div>
    </div>
  );
}

export default App;