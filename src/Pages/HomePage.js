import React, { useState } from "react";
import TypingBox from "../Components/TypingBox";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import { CircularProgress } from "@mui/material";
import { useTheme } from "../Context/ThemeContext";

const HomePage = () => {
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();

  // Function to handle global reset/restart with centered loader
  const handleRestart = (resetFn) => {
    setLoading(true);
    resetFn();
    setTimeout(() => {
      setLoading(false);
    }, 500); // 500ms for a smooth transition
  };

  if (loading) {
    return (
      <div className="center-of-screen" style={{ background: theme.background }}>
        <CircularProgress size={"5rem"} style={{ color: theme.typeBoxText }} />
      </div>
    );
  }

  return (
    <div>
      <div className="canvas">
        <Header />
        <TypingBox onRestart={handleRestart} />
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
