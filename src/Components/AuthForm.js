import React, { useState } from "react";
import { auth } from "../firebaseConfig";
import { toast } from "react-toastify";
import errorMapping from "../Utils/errorMapping";

const AuthForm = ({ isLogin, loginTheme }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Password validation
    if (!password) {
      tempErrors.password = "Password is required";
      isValid = false;
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    // Confirm Password validation (only for Signup)
    if (!isLogin) {
      if (!confirmPassword) {
        tempErrors.confirmPassword = "Please confirm your password";
        isValid = false;
      } else if (password !== confirmPassword) {
        tempErrors.confirmPassword = "Passwords do not match";
        isValid = false;
      }
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleInputFocus = (field) => {
    setErrors(prev => ({ ...prev, [field]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isLogin) {
      auth
        .signInWithEmailAndPassword(email, password)
        .then((res) => {
          toast.success("Logged In Successfully 🥳", {
            position: "top-center",
            autoClose: 3000,
            className: "toast-message",
          });
        })
        .catch((err) => {
          toast.error(errorMapping[err.code] || "Invalid Credentials", {
            position: "top-center",
            autoClose: 3000,
            className: "toast-message",
          });
        });
    } else {
      auth
        .createUserWithEmailAndPassword(email, password)
        .then((res) => {
          toast.success("User Created Successfully 🥳", {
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
    }
  };

  const inputStyle = {
    padding: '12px 14px',
    borderRadius: '12px',
    border: `1.5px solid rgba(0, 0, 0, 0.1)`, // Visible slight outline
    background: 'rgba(255, 255, 255, 0.5)',
    boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.05)',
    color: loginTheme.textColor,
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.2s ease'
  };

  const labelStyle = { 
    fontSize: '0.85rem', 
    fontWeight: 600, 
    opacity: 0.8, 
    color: loginTheme.textColor,
    marginLeft: '2px' 
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form" style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={labelStyle}>Email Address</label>
        <input
          type="email"
          placeholder="example@typeflow.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={(e) => {
            e.target.style.borderColor = loginTheme.typeBoxText;
            e.target.style.background = '#fff';
            handleInputFocus('email');
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(0, 0, 0, 0.1)';
            e.target.style.background = 'rgba(255, 255, 255, 0.5)';
          }}
          style={{...inputStyle, borderRadius: '5rem', borderColor: errors.email ? '#ff4d4d' : 'rgba(0, 0, 0, 0.1)'}}
        />
        {errors.email && <span style={{ color: '#ff4d4d', fontSize: '0.8rem', marginLeft: '2px', fontWeight: 600 }}>{errors.email}</span>}
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={labelStyle}>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={(e) => {
            e.target.style.borderColor = loginTheme.typeBoxText;
            e.target.style.background = '#fff';
            handleInputFocus('password');
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(0, 0, 0, 0.1)';
            e.target.style.background = 'rgba(255, 255, 255, 0.5)';
          }}
          style={{...inputStyle, borderRadius: '5rem', borderColor: errors.password ? '#ff4d4d' : 'rgba(0, 0, 0, 0.1)'}}
        />
        {errors.password && <span style={{ color: '#ff4d4d', fontSize: '0.8rem', marginLeft: '2px', fontWeight: 600 }}>{errors.password}</span>}
      </div>

      {!isLogin && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', animation: 'fadeIn 0.2s ease-out' }}>
          <label style={labelStyle}>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onFocus={(e) => {
              e.target.style.borderColor = loginTheme.typeBoxText;
              e.target.style.background = '#fff';
              handleInputFocus('confirmPassword');
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(0, 0, 0, 0.1)';
              e.target.style.background = 'rgba(255, 255, 255, 0.5)';
            }}
            style={{...inputStyle, borderRadius: '5rem', borderColor: errors.confirmPassword ? '#ff4d4d' : 'rgba(0, 0, 0, 0.1)'}}
          />
          {errors.confirmPassword && <span style={{ color: '#ff4d4d', fontSize: '0.8rem', marginLeft: '2px', fontWeight: 600 }}>{errors.confirmPassword}</span>}
        </div>
      )}

      <button
        type="submit"
        className="btn"
        style={{ 
          marginTop: '0.8rem',
          padding: '0.7rem',
          fontSize: '1rem',
          borderRadius: '5rem',
          backgroundColor: loginTheme.typeBoxText,
          color: (loginTheme.background === '#fcfaf8' ? '#fff' : loginTheme.background), // Ensure contrast
          border: 'none',
          boxShadow: `0 4px 12px ${loginTheme.typeBoxText}40`
        }}
      >
        {isLogin ? "Sign In" : "Sign Up"}
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </form>
  );
};

export default AuthForm;
