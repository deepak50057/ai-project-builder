import ReactMarkdown from "react-markdown";

function ResultCard({ result }) {
  return (
    <div className="result-card">
      <ReactMarkdown>{result}</ReactMarkdown>
    </div>
  );
}

export default ResultCard;