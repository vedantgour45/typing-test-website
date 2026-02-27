import React from "react";
import { GlobalStyle } from "./Styles/global";
import { ThemeProvider } from "styled-components";
import { useTheme } from "./Context/ThemeContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import UserPage from "./Pages/UserPage";
import LoginPage from "./Pages/LoginPage";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "./firebaseConfig";
import { CircularProgress } from "@mui/material";

function App() {
  const { theme } = useTheme();
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return (
      <div className="center-of-screen" style={{ background: theme.background }}>
        <CircularProgress size={"5rem"} style={{ color: theme.typeBoxText }} />
      </div>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <ToastContainer />
      <GlobalStyle />
      <Routes>
        <Route path="/" element={!user ? <LoginPage /> : <Navigate to="/home" />} />
        <Route path="/home" element={user ? <HomePage /> : <Navigate to="/" />} />
        <Route path="/user" element={user ? <UserPage /> : <Navigate to="/" />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
