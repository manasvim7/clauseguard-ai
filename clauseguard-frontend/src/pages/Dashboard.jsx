import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.result?.analysis;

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

      <div className="bg-paper text-ink rounded-sm p-6">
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

      <button
        onClick={() => navigate("/")}
        className="font-mono text-sm text-brass underline mt-8"
      >
        ← Analyze another document
      </button>
    </div>
  );
}

export default Dashboard;