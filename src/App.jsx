import { useAuth } from "./context/useAuth";
import Login from "./components/Login";
import Admin from "./pages/Admin";
import Employee from "./pages/Employee";
import "./App.css";

function App() {
  const { user } = useAuth();

  if (!user) return <Login />;

  if (user.role === "admin") return <Admin />;

  if (user.role === "employee") return <Employee />;

  return <Login />;
}

export default App;