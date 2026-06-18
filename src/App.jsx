import { useState } from "react";
import PromptBox from "./components/PromptBox";
import ResultCard from "./components/ResultCard";
import { generateProjectPlan } from "./services/groq";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const [history, setHistory] = useState(() => {
  const saved = localStorage.getItem("projectHistory");
  return saved ? JSON.parse(saved) : [];
});


  const generateProject = async () => {
  if (!prompt.trim()) {
    alert("Please enter a project idea");
    return;
  }

  setResult("Generating project plan...");

  const response = await generateProjectPlan(prompt);
  

  setResult(response);

const updatedHistory = [prompt, ...history];

setHistory(updatedHistory);

localStorage.setItem(
  "projectHistory",
  JSON.stringify(updatedHistory)
);
};

  return (
    <div className="app">
      <h1>AI Project Builder</h1>

      <PromptBox
        prompt={prompt}
        setPrompt={setPrompt}
        generateProject={generateProject}
      />

     <div className="history-section">
  <h2>Project History</h2>

  {history.length === 0 ? (
    <p>No projects generated yet</p>
  ) : (
    history.map((item, index) => (
      <div key={index} className="history-item">
        {item}
      </div>
    ))
  )}
</div>
      {result && <ResultCard result={result} />}
    </div>
  );
}

export default App;