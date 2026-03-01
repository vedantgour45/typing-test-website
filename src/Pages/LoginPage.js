import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import AuthForm from "../Components/AuthForm";
import KeyboardAltIcon from "@mui/icons-material/KeyboardAlt";
import { loginTheme } from "../Utils/themeOptions";
import { useTheme } from "../Context/ThemeContext";
import GoogleButton from "react-google-button";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { toast } from "react-toastify";
import errorMapping from "../Utils/errorMapping";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const [user, loading] = useAuthState(auth);

  useEffect(() => {
    if (!loading && user) {
      navigate("/home");
    }
  }, [user, loading, navigate]);

  const googleProvider = new GoogleAuthProvider();

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then(async (res) => {
        // Ensure user document exists for Google Sign In
        const { uid, displayName, email } = res.user;
        const userRef = db.collection("Users").doc(uid);
        const doc = await userRef.get();

        if (!doc.exists) {
          await userRef.set(
            {
              displayName: displayName || email.split("@")[0],
              email: email,
              xp: 0,
              level: 1,
              totalTests: 0,
              createdAt: new Date(),
            },
            { merge: true },
          );
        }

        toast.success("Signed In Successfully 🥳", {
          position: "top-center",
          autoClose: 3000,
          className: "toast-message",
        });
      })
      .catch((err) => {
        toast.error(errorMapping[err.code] || "Some Error Occured", {
          position: "top-center",
          autoClose: 3000,
          className: "toast-message",
        });
      });
  };

  return (
    <div
      className="login-page-container"
      style={{
        display: "flex",
        width: "100vw",
        margin: 0,
        padding: 0,
      }}
    >
      {/* Left Side: Branding */}
      <div
        style={{
          flex: 1,
          background: `linear-gradient(135deg, ${loginTheme.background} 0%, #f0edea 100%)`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRight: "1px solid rgba(0,0,0,0.08)",
          padding: "4rem",
          minHeight: "300px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "2.5rem",
          }}
        >
          {/* Logo row */}
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div
              style={{
                background: loginTheme.typeBoxText,
                color: loginTheme.background,
                padding: "12px",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 8px 24px ${loginTheme.typeBoxText}40`,
              }}
            >
              <KeyboardAltIcon style={{ fontSize: "3rem" }} />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "2.5rem",
                  fontWeight: 900,
                  letterSpacing: "-1.5px",
                  color: loginTheme.textColor,
                  lineHeight: "1",
                }}
              >
                Type<span style={{ color: loginTheme.typeBoxText }}>Flow</span>
              </span>
              <span
                style={{
                  fontSize: "0.85rem",
                  opacity: 0.5,
                  fontWeight: 600,
                  letterSpacing: "2px",
                  marginTop: "5px",
                  color: loginTheme.textColor,
                }}
              >
                MASTER YOUR KEYSTROKES
              </span>
            </div>
          </div>

          {/* Welcome text */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <Typography
              variant="h4"
              style={{ fontWeight: 800, color: loginTheme.textColor }}
            >
              Welcome to TypeFlow! 👋
            </Typography>
            <Typography
              variant="body1"
              style={{
                opacity: 0.65,
                color: loginTheme.textColor,
                maxWidth: "360px",
              }}
            >
              Please sign-in to your account and start the adventure
            </Typography>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div
        style={{
          flex: 1,
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "3rem",
          height: "100%",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "420px",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          <div
            className="toggle-buttons"
            style={{ background: "rgba(0,0,0,0.05)" }}
          >
            <button
              className={`toggle-btn ${isLogin ? "active" : ""}`}
              onClick={() => setIsLogin(true)}
              style={{
                color: isLogin ? loginTheme.background : loginTheme.textColor,
                backgroundColor: isLogin
                  ? loginTheme.typeBoxText
                  : "transparent",
                borderColor: loginTheme.typeBoxText,
              }}
            >
              Login
            </button>
            <button
              className={`toggle-btn ${!isLogin ? "active" : ""}`}
              onClick={() => setIsLogin(false)}
              style={{
                color: !isLogin ? loginTheme.background : loginTheme.textColor,
                backgroundColor: !isLogin
                  ? loginTheme.typeBoxText
                  : "transparent",
                borderColor: loginTheme.typeBoxText,
              }}
            >
              Sign Up
            </button>
          </div>

          <AuthForm isLogin={isLogin} loginTheme={loginTheme} />

          <Box className="google-signin-box">
            <span
              className="or-divider"
              style={{ color: loginTheme.textColor }}
            >
              - OR -
            </span>
            <GoogleButton
              onClick={handleGoogleSignIn}
              type="light"
              className="google-btn-custom"
              style={{
                borderRadius: "5rem",
                overflow: "hidden",
                marginTop: "0.5rem",
                width: "100%",
                border: `1px solid ${loginTheme.typeBoxText}`,
                boxShadow: `0 4px 12px ${loginTheme.typeBoxText}40`,
              }}
            />
          </Box>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
