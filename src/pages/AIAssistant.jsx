import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AIAssistant() {
  const nav = useNavigate();

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = () => {
    if (
      question.toLowerCase().includes("high risk")
    ) {
      setAnswer(
        "This patient is high risk because insurance approval is delayed and treatment is time-sensitive."
      );
    } else if (
      question.toLowerCase().includes("insurance")
    ) {
      setAnswer(
        "Insurance verification is pending. Early approval can reduce treatment delays."
      );
    } else {
      setAnswer(
        "AI Recommendation: Monitor patient status and complete documentation."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 p-8">

      <button
        onClick={() => nav("/dashboard")}
        className="mb-6 bg-indigo-600 text-white px-5 py-2 rounded-xl"
      >
        ← Dashboard
      </button>

      <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold mb-6">
          AI Healthcare Assistant 🤖
        </h1>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something about patient risk..."
          className="w-full border p-4 rounded-xl h-40"
        />

        <button
          onClick={askAI}
          className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-xl"
        >
          Ask AI
        </button>

        {answer && (
          <div className="mt-6 bg-blue-50 p-6 rounded-2xl">
            <h2 className="font-bold mb-2">
              AI Response
            </h2>

            <p>{answer}</p>
          </div>
        )}

      </div>

    </div>
  );
}