import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-700">

      <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-10 rounded-3xl shadow-2xl w-[400px]">

        <h1 className="text-4xl font-bold text-white text-center mb-2">
          MediBridge AI
        </h1>

        <p className="text-center text-white mb-8">
          Hospital Admin Login
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-xl mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-xl mb-4"
        />

        <button
          onClick={() => nav("/home")}
          className="w-full bg-white text-indigo-700 font-bold py-3 rounded-xl"
        >
          Login
        </button>

      </div>

    </div>
  );
}