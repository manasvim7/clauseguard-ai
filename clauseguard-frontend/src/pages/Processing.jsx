import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const steps = [
  "Reading document...",
  "Extracting clauses...",
  "Detecting risks...",
  "Generating summary...",
];

function Processing() {
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const file = location.state?.file;

  useEffect(() => {
    if (!file) {
      navigate("/");
      return;
    }

    // Cycle the display text while the real request runs
    const textTimer = setInterval(() => {
      setStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1200);

    const formData = new FormData();
    formData.append("file", file);

    axios
      .post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        clearInterval(textTimer);
        navigate("/dashboard", { state: { result: res.data } });
      })
      .catch((err) => {
        clearInterval(textTimer);
        console.error(err);
        setError("Something went wrong analyzing this document. Please try again.");
      });

    return () => clearInterval(textTimer);
  }, []);

  return (
    <div className="min-h-screen bg-ink text-paper flex items-center justify-center px-6">
      {error ? (
        <div className="text-center">
          <p className="font-mono text-wine text-lg mb-4">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="font-mono text-sm text-paper/60 underline"
          >
            ← Try again
          </button>
        </div>
      ) : (
        <p className="font-mono text-xl tracking-wide">{steps[stepIndex]}</p>
      )}
    </div>
  );
}

export default Processing;