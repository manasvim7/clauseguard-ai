import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      navigate("/processing", { state: { file } });
    }
  };

  return (
    <div className="min-h-screen bg-ink text-paper flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-16 items-center">

        {/* Left: headline + CTA */}
        <div>
          <p className="font-mono text-xs tracking-widest text-brass uppercase mb-6">
            AI Document Intelligence
          </p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-6">
            Read the fine print
            <br />
            <span className="italic text-brass">in seconds,</span> not hours.
          </h1>
          <p className="text-paper/70 text-lg mb-10 max-w-md">
            Upload any contract, offer letter, or agreement. ClauseGuard AI
            finds the risky clauses, explains them in plain English, and
            answers your questions.
          </p>

          <label className="inline-flex items-center gap-3 bg-wine hover:bg-wine/90 transition-colors text-paper px-7 py-4 rounded-sm cursor-pointer font-medium">
            Upload Contract
            <span className="text-paper/60">→</span>
            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
          <p className="font-mono text-xs text-paper/40 mt-4">
            Supports PDF · under 10MB
          </p>
        </div>

        {/* Right: signature tilted contract card */}
        <div className="relative flex justify-center">
          <div className="bg-paper text-ink w-80 rounded-sm shadow-2xl p-7 rotate-3 font-mono text-sm relative">
            <p className="text-xs text-ink/40 mb-4 tracking-widest uppercase">
              Employment Agreement
            </p>
            <p className="text-ink/70 leading-relaxed mb-3">
              ...Employee shall not work for any
            </p>
            <p className="bg-amber/20 border-l-2 border-amber px-2 py-1 -mx-2 mb-3 leading-relaxed">
              competitor within 24 months of termination...
            </p>
            <p className="text-ink/70 leading-relaxed">
              subject to Clause 14 herein.
            </p>

            {/* Annotation callout */}
            <div className="absolute -right-10 top-24 bg-wine text-paper text-xs rounded-sm px-3 py-2 shadow-lg -rotate-2 w-40">
              <span className="font-mono">⚠ Medium risk</span>
              <p className="text-paper/70 mt-1 leading-snug">
                Broader than typical non-compete terms
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Landing;