import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;
  const data = result?.analysis;
  const documentId = result?.documentId;

  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim() || asking) return;

    const userMessage = question;
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setQuestion("");
    setAsking(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        documentId,
        question: userMessage,
      });
      setMessages((prev) => [...prev, { role: "ai", text: res.data.answer }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Something went wrong answering that. Please try again." },
      ]);
    } finally {
      setAsking(false);
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-ink text-paper flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-paper/60 mb-4">No document analyzed yet.</p>
          <button
            onClick={() => navigate("/")}
            className="font-mono text-sm text-brass underline"
          >
            ← Upload a document
          </button>
        </div>
      </div>
    );
  }

  const riskColor = {
    Low: "text-sage",
    Medium: "text-amber",
    High: "text-wine",
  };

  return (
    <div className="min-h-screen bg-ink text-paper p-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">{data.contractType}</h1>
        <span className={`font-mono text-sm ${riskColor[data.riskLevel] || "text-paper"}`}>
          ● {data.riskLevel} Risk
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-paper text-ink rounded-sm p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-3">
            Summary
          </h2>
          <p className="text-ink/80 leading-relaxed">{data.summary}</p>
        </div>
        <div className="bg-paper text-ink rounded-sm p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-3">
            Key Info
          </h2>
          <ul className="space-y-2 text-sm">
            {Object.entries(data.keyInfo || {}).map(([key, value]) => (
              <li key={key}>
                <span className="text-ink/40 font-mono text-xs uppercase">{key}: </span>
                <span className="text-ink/80">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-paper text-ink rounded-sm p-6 mb-6">
        <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-4">
          Clauses
        </h2>
        <div className="space-y-4">
          {(data.clauses || []).map((clause, i) => (
            <div key={i} className="border-l-2 border-brass pl-4">
              <p className="font-medium">{clause.title}</p>
              <p className="text-ink/60 text-sm mt-1">{clause.plainExplanation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-paper text-ink rounded-sm p-6 mb-6">
        <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-4">
          Risk Flags
        </h2>
        <div className="space-y-4">
          {(data.risks || []).map((risk, i) => (
            <div key={i}>
              <p className="font-medium">
                {risk.clauseTitle}{" "}
                <span className={`font-mono text-xs ${riskColor[risk.riskLevel] || ""}`}>
                  ● {risk.riskLevel}
                </span>
              </p>
              <p className="text-ink/60 text-sm mt-1">{risk.reason}</p>
              <p className="text-ink/40 text-sm mt-1 italic">{risk.recommendation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat section */}
      <div className="bg-paper text-ink rounded-sm p-6 mb-6">
        <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-4">
          Ask About This Document
        </h2>

        <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
          {messages.length === 0 && (
            <p className="text-ink/40 text-sm italic">
              Ask anything — e.g. "Can I resign anytime?" or "What happens if I break this contract?"
            </p>
          )}
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`text-sm ${msg.role === "user" ? "text-right" : "text-left"}`}
            >
              <span
                className={`inline-block px-3 py-2 rounded-sm max-w-md ${
                  msg.role === "user"
                    ? "bg-ink text-paper"
                    : "bg-wine/10 text-ink border-l-2 border-wine"
                }`}
              >
                {msg.text}
              </span>
            </div>
          ))}
          {asking && (
            <p className="text-ink/40 text-sm font-mono italic">Thinking...</p>
          )}
        </div>

        <form onSubmit={handleAsk} className="flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question..."
            className="flex-1 border border-ink/20 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-wine bg-white"
          />
          <button
            type="submit"
            disabled={asking}
            className="bg-wine text-paper px-5 py-2 rounded-sm text-sm font-medium disabled:opacity-50"
          >
            Ask
          </button>
        </form>
      </div>

      <button
        onClick={() => navigate("/")}
        className="font-mono text-sm text-brass underline"
      >
        ← Analyze another document
      </button>
    </div>
  );
}

export default Dashboard;