import React, { useState, useRef, useEffect } from "react";
import { themeOptions } from "../Utils/themeOptions";
import { useTheme } from "../Context/ThemeContext";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { Tooltip } from "@mui/material";
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PaletteIcon from '@mui/icons-material/Palette';

const Footer = () => {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const menuRef = useRef(null);

  const handleChange = (themeObj) => {
    setTheme(themeObj);
    localStorage.setItem("theme", JSON.stringify(themeObj));
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="footer">
      <div className="links">
        <Tooltip title="Checkout my GitHub">
          <a href="https://github.com/vedantgour45" target="_blank" rel="noreferrer" style={{ display: 'flex' }}>
            <GitHubIcon style={{ transform: "scale(1.2)" }} />
          </a>
        </Tooltip>
        <Tooltip title="Connect with me on LinkedIn">
          <a href="https://www.linkedin.com/in/vedantgour45" target="_blank" rel="noreferrer" style={{ display: 'flex' }}>
            <LinkedInIcon style={{ transform: "scale(1.3)" }} />
          </a>
        </Tooltip>
      </div>

      <div className="themeButton" ref={menuRef} style={{ position: 'relative' }}>
        <div 
            onClick={() => setOpen(!open)}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                borderRadius: '50px',
                background: theme.typeBoxText,
                color: theme.background,
                cursor: 'pointer',
                fontWeight: 'bold',
                boxShadow: `0 4px 15px rgba(0,0,0,0.1)`,
                transition: 'all 0.3s ease'
            }}
        >
            <PaletteIcon />
            <span>{theme.label}</span>
            <KeyboardArrowUpIcon style={{ 
                transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease'
            }}/>
        </div>

        {open && (
            <div style={{
                position: 'absolute',
                bottom: '100%',
                right: '0',
                marginBottom: '10px',
                background: theme.background,
                border: `1px solid ${theme.typeBoxText}`,
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: `0 10px 30px rgba(0,0,0,0.15)`,
                zIndex: 100,
                width: '100%',
                minWidth: '220px',
                maxHeight: '300px',
                overflowY: 'auto'
            }}>
                {themeOptions.map((opt, index) => (
                    <div 
                        key={index}
                        onClick={() => handleChange(opt.value)}
                        style={{
                            padding: '12px 16px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            color: theme.textColor,
                            fontWeight: opt.value.label === theme.label ? 'bold' : 'normal',
                            background: opt.value.label === theme.label ? `${theme.typeBoxText}20` : 'transparent',
                            transition: 'background 0.2s',
                            borderBottom: index < themeOptions.length - 1 ? `1px solid ${theme.typeBoxText}20` : 'none'
                        }}
                        onMouseEnter={(e) => {
                            if (opt.value.label !== theme.label) e.target.style.background = `${theme.typeBoxText}10`;
                        }}
                        onMouseLeave={(e) => {
                            if (opt.value.label !== theme.label) e.target.style.background = 'transparent';
                        }}
                    >
                        {/* Little color preview circles */}
                        <div style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: opt.value.typeBoxText,
                            border: `2px solid ${opt.value.background}`,
                            boxShadow: '0 0 0 1px rgba(0,0,0,0.2)'
                        }} />
                        {opt.label}
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default Footer;
