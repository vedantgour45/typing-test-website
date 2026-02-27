import React from "react";
import { useTestMode } from "../Context/TestModeContext";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import TimerIcon from '@mui/icons-material/Timer';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import { Tooltip, Typography, Box } from "@mui/material";

const UpperMenu = ({ countDown, reset }) => {
  const { 
    testTime, setTestTime, 
    testMode, setTestMode, 
    testWords, setTestWords,
    suddenDeath, setSuddenDeath 
  } = useTestMode();

  const updateTime = (e) => {
    setTestTime(Number(e.target.id));
  };

  const updateWords = (e) => {
    setTestWords(Number(e.target.id));
  };

  const handleModeChange = (mode) => {
    setTestMode(mode);
    reset();
  };

  const toggleSuddenDeath = () => {
    setSuddenDeath(!suddenDeath);
  };

  return (
    <div className="upper-menu">
      <div className="left-menu">
        <div className="counter">
          <div className="countdown" style={{ opacity: testMode === 'zen' ? 0.2 : 1 }}>
            {testMode === 'zen' ? '∞' : countDown}
          </div>
          <Tooltip title={"Reset Test"}>
            <RestartAltIcon className="restart" onClick={reset} style={{ cursor: 'pointer' }} />
          </Tooltip>
        </div>
      </div>

      <div className="center-menu">
        <div className="modes-group">
          <Tooltip title="Time Mode">
            <div className={`mode-icon ${testMode === 'time' ? 'active' : ''}`} onClick={() => handleModeChange('time')}>
              <TimerIcon />
            </div>
          </Tooltip>
          <Tooltip title="Word Count Mode">
            <div className={`mode-icon ${testMode === 'words' ? 'active' : ''}`} onClick={() => handleModeChange('words')}>
              <FormatListNumberedIcon />
            </div>
          </Tooltip>
          <Tooltip title="Zen Mode (No Timer)">
            <div className={`mode-icon ${testMode === 'zen' ? 'active' : ''}`} onClick={() => handleModeChange('zen')}>
              <SelfImprovementIcon />
            </div>
          </Tooltip>
        </div>

        <div className="separator" />

        <div className="sub-modes">
          {testMode === 'time' && (
            <div className="time-modes">
              {[15, 30, 60, 120].map((t) => (
                <div key={t} id={t} className={`sub-mode ${testTime === t ? 'active' : ''}`} onClick={updateTime}>
                  {t}s
                </div>
              ))}
            </div>
          )}
          {testMode === 'words' && (
            <div className="word-modes">
              {[10, 25, 50, 100].map((w) => (
                <div key={w} id={w} className={`sub-mode ${testWords === w ? 'active' : ''}`} onClick={updateWords}>
                  {w}
                </div>
              ))}
            </div>
          )}
          {testMode === 'zen' && (
              <div className="mode-label" style={{ opacity: 0.6, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  ZEN MODE ACTIVE
              </div>
          )}
        </div>
      </div>

      <div className="right-menu">
        <Tooltip 
          title={
            <Box sx={{ p: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 800, mb: 0.5 }}>Sudden Death</Typography>
              <Typography variant="caption" sx={{ display: 'block' }}>If enabled, one single typing mistake will end the test immediately. High stakes practice!</Typography>
            </Box>
          }
          arrow
        >
           <div 
             className={`difficulty-toggle ${suddenDeath ? 'active' : ''}`} 
             onClick={toggleSuddenDeath}
             style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}
           >
              <FlashOnIcon />
              <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>{suddenDeath ? 'ON' : 'OFF'}</span>
           </div>
        </Tooltip>
      </div>
    </div>
  );
};

export default UpperMenu;
