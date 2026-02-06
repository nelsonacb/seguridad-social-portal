import { BrowserRouter as Router } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";
import { AuthProvider } from "./context/auth-context";
import { AllRoutes } from "./routes";
import "./App.css";

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="tramites-theme">
      <AuthProvider>
        <Router>
          <AllRoutes />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
