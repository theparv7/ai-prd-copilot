import { useState } from "react";

function App() {
  const [idea, setIdea] = useState("");
  const [output, setOutput] = useState("");

  const generatePRD = async () => {
    if (!idea.trim()) {
      alert("Please enter a product idea first!");
      return;
    }
  
    try {
      const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea }),
      });
  
      const data = await response.json();
      setOutput(data.result);
  
    } catch (error) {
      console.error(error);
      alert("Something went wrong connecting to AI.");
    };
  
    if (!idea.trim()) {
      alert("Please enter a product idea first!");
      return;
    }
  
    const result = `
  🧠 Product Idea: ${idea}
  
  📌 Problem Statement:
  Users struggle with ${idea} because existing solutions are inefficient.
  
  👥 Target Users:
  Busy professionals and early adopters.
  
  🚀 MVP Scope:
  - Core functionality
  - Basic onboarding
  - Simple dashboard
  
  📊 Success Metrics:
  - 30% 7-day retention
  - 15% conversion rate
  - NPS > 40
  
  ⚠️ Risks:
  - Competition
  - Low engagement
  - Feature complexity
    `;
  
    setOutput(result);
  };
  
  return (
    <div className="card">
      <h1>AI PRD Co-Pilot 🚀</h1>
  
      <textarea
        rows="4"
        placeholder="Enter your product idea..."
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
      />
  
      <button onClick={generatePRD}>
        Generate PRD
      </button>
  
      {output && (
        <div className="output">
          {output}
        </div>
      )}
    </div>
  );
}
  

export default App;
