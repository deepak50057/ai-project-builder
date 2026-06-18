function PromptBox({ prompt, setPrompt, generateProject }) {
  return (
    <div>
      <textarea
        rows="5"
        placeholder="Describe your project..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button onClick={generateProject}>
        Generate Project
      </button>
    </div>
  );
}

export default PromptBox;