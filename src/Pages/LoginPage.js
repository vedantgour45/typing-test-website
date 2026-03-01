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
      style={{ background: loginTheme.background, color: loginTheme.textColor }}
    >
      <div
        className="login-card"
        style={{
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(20px)",
          border: `1px solid ${loginTheme.typeBoxText}40`,
          boxShadow: `0 12px 40px rgba(255, 123, 0, 0.08)`,
          width: "500px", // Slightly bigger width for better UI
        }}
      >
        <div className="login-header">
          <Typography
            variant="p"
            style={{ fontWeight: 600, color: loginTheme.typeBoxText }}
          >
            Welcome to
          </Typography>

          <div
            className="logo"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                background: loginTheme.typeBoxText,
                color: loginTheme.background,
                padding: "8px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 4px 15px ${loginTheme.typeBoxText}40`,
              }}
            >
              <KeyboardAltIcon style={{ fontSize: "2rem" }} />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.8rem",
                  fontWeight: 900,
                  letterSpacing: "-1px",
                  color: loginTheme.textColor,
                  lineHeight: "1",
                }}
              >
                Type<span style={{ color: loginTheme.typeBoxText }}>Flow</span>
              </span>
              <span
                style={{
                  fontSize: "0.8rem",
                  opacity: 0.6,
                  fontWeight: 600,
                  letterSpacing: "1px",
                  marginTop: "4px",
                }}
              >
                MASTER YOUR KEYSTROKES
              </span>
            </div>
          </div>

          <Typography
            variant="caption"
            style={{ opacity: 0.8, color: loginTheme.textColor, fontStyle: "italic" }}
          >
            Elevate your typing skills to the next level
          </Typography>
        </div>

        <div
          className="toggle-buttons"
          style={{ background: "rgba(0,0,0,0.05)" }}
        >
          <button
            className={`toggle-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
            style={{
              color: isLogin ? loginTheme.background : loginTheme.textColor,
              backgroundColor: isLogin ? loginTheme.typeBoxText : "transparent",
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

        <div className="form-container">
          <AuthForm isLogin={isLogin} loginTheme={loginTheme} />
        </div>

        <Box className="google-signin-box">
          <span className="or-divider" style={{ color: loginTheme.textColor }}>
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
              border: `1px solid ${loginTheme.typeBoxText}`,
              boxShadow: `0 4px 12px ${loginTheme.typeBoxText}40`,
            }}
          />
        </Box>
      </div>
    </div>
  );
};

export default LoginPage;
