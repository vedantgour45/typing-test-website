import React from "react";
import AccountCircle from "./AccountCircle";
import { useTheme } from "../Context/ThemeContext";
import KeyboardAltIcon from '@mui/icons-material/KeyboardAlt';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { Tooltip } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="header" style={{
        display: 'flex',
        width: '100%',
        margin: '0 auto',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 0'
    }}>
      <div className="logo" onClick={() => navigate('/home')} style={{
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

      <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Tooltip title="Leaderboard">
            <Link to="/leaderboard" style={{ color: 'inherit', textDecoration: 'none', display: 'flex' }}>
                <EmojiEventsIcon 
                  style={{ 
                    fontSize: '2rem', 
                    color: theme.typeBoxText, 
                    cursor: 'pointer', 
                    transition: 'all 0.3s ease',
                    filter: `drop-shadow(0 2px 4px ${theme.typeBoxText}40)`
                  }} 
                  onMouseEnter={(e) => {e.target.style.transform = 'scale(1.15)'}}
                  onMouseLeave={(e) => {e.target.style.transform = 'scale(1)'}}
                />
            </Link>
        </Tooltip>
        <div className="user-icon">
            <AccountCircle />
        </div>
      </div>
    </div>
  );
};

export default Header;
