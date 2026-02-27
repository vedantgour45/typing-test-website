import React from "react";
import AccountCircle from "./AccountCircle";
import { useTheme } from "../Context/ThemeContext";
import KeyboardAltIcon from '@mui/icons-material/KeyboardAlt';

const Header = () => {
  const { theme } = useTheme();

  return (
    <div className="header" style={{
        display: 'flex',
        width: '100%',
        margin: '0 auto',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 0'
    }}>
      <div className="logo" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer',
          transition: 'transform 0.3s ease'
      }}>
        <div style={{
            background: theme.typeBoxText,
            color: theme.background,
            padding: '8px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 4px 15px ${theme.typeBoxText}40`
        }}>
            <KeyboardAltIcon style={{ fontSize: '2rem' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ 
                fontFamily: "'Inter', sans-serif", 
                fontSize: '1.8rem', 
                fontWeight: 900, 
                letterSpacing: '-1px',
                color: theme.textColor,
                lineHeight: '1'
            }}>Type<span style={{ color: theme.typeBoxText }}>Flow</span></span>
            <span style={{
                fontSize: '0.8rem',
                opacity: 0.6,
                fontWeight: 600,
                letterSpacing: '1px',
                marginTop: '4px'
            }}>MASTER YOUR KEYSTROKES</span>
        </div>
      </div>

      <div className="user-icon">
        <AccountCircle />
      </div>
    </div>
  );
};

export default Header;
