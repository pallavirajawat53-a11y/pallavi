import "./App.css";
import bg from "./assets/language-bg.jpg";

function App() {
  return (
    <div className="app-container" style={{ backgroundImage: 'url(${bg})' }}>
      <div className="glass-card">
        <h1>PRO Translator</h1>

        <textarea
          className="input-box"
          placeholder="Enter text here..."
        />

        <select className="dropdown">
          <option value="hi">Hindi</option>
          <option value="en">English</option>
          <option value="mr">Marathi</option>
          <option value="es">Spanish</option>
        </select>

        <button className="btn">Translate</button>

        <div className="output-box">Translated Output:</div>
      </div>
    </div>
  );
}

export default App;