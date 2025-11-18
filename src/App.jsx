import { useAuth } from "./context/AuthContext.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-brandBg">
      {user ? <Dashboard /> : <LoginPage />}
    </div>
  );
}
