import { useState } from "react";
import { login, register } from "../firebase/auth";

export default function LoginForm({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await register(email, password);
      setUser({ email });
    } catch (e) {
      alert(e.message);
    }
  };

  const handleLogin = async () => {
    try {
      await login(email, password);
      setUser({ email });
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl mb-6 font-bold">⁴⁰⁴⌕Bug Tracker⌕⁴⁰⁴</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 mb-2 rounded text-black w-64"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 mb-4 rounded text-black w-64"
      />
      <div className="flex gap-2">
        <button onClick={handleLogin} className="bg-blue-500 hover:bg-blue-600 p-2 rounded w-32">
          Giriş Yap
        </button>
        <button onClick={handleRegister} className="bg-green-500 hover:bg-green-600 p-2 rounded w-32">
          Kaydol
        </button>
      </div>
    </div>
  );
}