import { Route, Routes } from "react-router-dom";
import "./css/App.css";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Admin from "./pages/Admin";
import NavBar from "./components/NavBar";
import "./css/App.css";
import { DestinationProvider } from "./contexts/DestinationContext";
import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "./LoginButton";
import LogoutLandingPage from "./pages/LogoutLandingPage";

function App() {
  const { isAuthenticated, isLoading, error } = useAuth0();

  if (isLoading) {
    return (
      <div className="app-container">
        <div className="loading-state">
          <div className="loading-text">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-state">
          <div className="error-title">Oops!</div>
          <div className="error-message">Something went wrong</div>
          <div className="error-sub-message">{error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {isAuthenticated ? (
        <DestinationProvider>
          <NavBar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/logout" element={<LogoutLandingPage />} />
            </Routes>
          </main>
        </DestinationProvider>
      ) : (
        <div className="app-container">
          <div className="action-card">
            <p className="action-text">
              Get started by signing in to your account
            </p>
            <LoginButton />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
