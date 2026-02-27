import React, { useState } from "react";
import { auth, db } from "../firebaseConfig";
import { toast } from "react-toastify";
import errorMapping from "../Utils/errorMapping";
import { IconButton, InputAdornment } from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

const AuthForm = ({ isLogin, loginTheme }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    // Name validation (only for Signup)
    if (!isLogin && !name) {
      tempErrors.name = "Public name is required";
      isValid = false;
    }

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
            // Create user profile in Firestore
            const { uid } = res.user;
            db.collection("Users").doc(uid).set({
                displayName: name,
                email: email,
                xp: 0,
                level: 1,
                totalTests: 0,
                createdAt: new Date()
            }, { merge: true }).then(() => {
                toast.success("Account Created Successfully 🥳", {
                    position: "top-center",
                    autoClose: 3000,
                    className: "toast-message",
                });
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
    paddingRight: '45px', // Space for the eye icon
    borderRadius: '12px',
    border: `1.5px solid rgba(0, 0, 0, 0.1)`, 
    background: 'rgba(255, 255, 255, 0.5)',
    boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.05)',
    color: loginTheme.textColor,
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.2s ease',
    width: '100%'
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
      
      {!isLogin && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', animation: 'fadeIn 0.2s ease-out' }}>
            <label style={labelStyle}>Public Name</label>
            <input
                type="text"
                placeholder="How should others see you?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={(e) => {
                    e.target.style.borderColor = loginTheme.typeBoxText;
                    e.target.style.background = '#fff';
                    handleInputFocus('name');
                }}
                onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                    e.target.style.background = 'rgba(255, 255, 255, 0.5)';
                }}
                style={{...inputStyle, borderRadius: '5rem', borderColor: errors.name ? '#ff4d4d' : 'rgba(0, 0, 0, 0.1)', paddingRight: '14px'}}
            />
            {errors.name && <span style={{ color: '#ff4d4d', fontSize: '0.8rem', marginLeft: '2px', fontWeight: 600 }}>{errors.name}</span>}
        </div>
      )}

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
          style={{...inputStyle, borderRadius: '5rem', borderColor: errors.email ? '#ff4d4d' : 'rgba(0, 0, 0, 0.1)', paddingRight: '14px'}}
        />
        {errors.email && <span style={{ color: '#ff4d4d', fontSize: '0.8rem', marginLeft: '2px', fontWeight: 600 }}>{errors.email}</span>}
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={labelStyle}>Password</label>
        <div style={{ position: 'relative', width: '100%' }}>
            <input
                type={showPassword ? "text" : "password"}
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
            <IconButton
                onClick={() => setShowPassword(!showPassword)}
                style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'rgba(0,0,0,0.5)'
                }}
                size="small"
            >
                {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
            </IconButton>
        </div>
        {errors.password && <span style={{ color: '#ff4d4d', fontSize: '0.8rem', marginLeft: '2px', fontWeight: 600 }}>{errors.password}</span>}
      </div>

      {!isLogin && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', animation: 'fadeIn 0.2s ease-out' }}>
          <label style={labelStyle}>Confirm Password</label>
          <div style={{ position: 'relative', width: '100%' }}>
              <input
                type={showConfirmPassword ? "text" : "password"}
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
              <IconButton
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'rgba(0,0,0,0.5)'
                }}
                size="small"
              >
                  {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </IconButton>
          </div>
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
          color: (loginTheme.background === '#fcfaf8' ? '#fff' : loginTheme.background),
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
