import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginScreen } from "./components/LoginScreen";
import { IntroModal } from "./components/IntroModal";
import { HomePage } from "./components/HomePage";
import { MyToolsPage } from "./components/MyToolsPage";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showIntro, setShowIntro] = useState(false);

  const handleSignIn = () => {
    setIsAuthenticated(true);
    setShowIntro(true);
  };

  if (!isAuthenticated) {
    return <LoginScreen onSignIn={handleSignIn} />;
  }

  return (
    <BrowserRouter>
      <div className="size-full">
        <IntroModal isOpen={showIntro} onClose={() => setShowIntro(false)} />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/my-tools" element={<MyToolsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}