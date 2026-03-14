import { useState } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <LoginForm setUser={setUser} />;
  }

  return <Dashboard user={user} setUser={setUser} />;
}