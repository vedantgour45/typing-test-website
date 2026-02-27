import React, { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import HistoryIcon from '@mui/icons-material/History';
import BoltIcon from '@mui/icons-material/Bolt';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

const TableUserData = ({ data }) => {
  const [showAll, setShowAll] = useState(false);
  
  // High-performance limit: Just show the last 12 activities by default
  const displayData = showAll ? data : data.slice(0, 12);

  return (
    <div style={{ width: '100%', marginTop: '3rem' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, opacity: 0.8 }}>
                <HistoryIcon />
                <Typography variant="h5" sx={{ fontWeight: 800 }}>Recent <span style={{ opacity: 0.5 }}>Activities</span></Typography>
            </Box>
            
            {data.length > 12 && (
                <Button 
                    onClick={() => setShowAll(!showAll)}
                    startIcon={showAll ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    sx={{ 
                        color: 'inherit', 
                        opacity: 0.6, 
                        textTransform: 'none',
                        '&:hover': { opacity: 1, background: 'rgba(255,255,255,0.05)' }
                    }}
                >
                    {showAll ? 'Show Recent Only' : `View All (${data.length})`}
                </Button>
            )}
        </Box>

        <div className={showAll ? "results-grid scrollable-container" : "results-grid"} style={showAll ? { maxHeight: '80vh', overflowY: 'auto', paddingRight: '10px' } : {}}>
            {displayData.map((item, i) => (
                <div className="result-card" key={i}>
                    <div className="card-header">
                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Typography variant="caption" sx={{ fontWeight: 800, opacity: 0.4, letterSpacing: '0.5px', fontSize: '0.65rem' }}>TYPING PERFORMANCE</Typography>
                            <div className="wpm-badge">{item.wpm} <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>WPM</span></div>
                        </Box>
                        <div className="acc-badge">{item.accuracy}%</div>
                    </div>

                    <Box sx={{ mt: 1 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', opacity: 0.7 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderRight: '1px solid rgba(255,255,255,0.05)', paddingRight: '8px' }}>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 700 }}>Correct</Typography>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 900 }}>{item.correctCharacters}</Typography>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: '4px' }}>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 700 }}>Incorrect</Typography>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 900 }}>{item.incorrectCharacters}</Typography>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderRight: '1px solid rgba(255,255,255,0.05)', paddingRight: '8px' }}>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 700 }}>Missed</Typography>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 900 }}>{item.missedCharacters}</Typography>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: '4px' }}>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 700 }}>Extra</Typography>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 900 }}>{item.extraCharacters}</Typography>
                            </div>
                        </div>
                    </Box>

                    <div className="card-footer">
                        <span>{item.timeStamp.toDate().toLocaleDateString('en-GB')}</span>
                        <span>{item.timeStamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>

                    {/* Fun decorative element */}
                    <BoltIcon sx={{ 
                        position: 'absolute', 
                        right: '-5px', 
                        top: '50%', 
                        transform: 'translateY(-50%)', 
                        fontSize: '4rem', 
                        opacity: 0.02,
                        pointerEvents: 'none'
                    }} />
                </div>
            ))}
        </div>
        
        {data.length === 0 && (
            <Box sx={{ textAlign: 'center', p: 5, border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '20px' }}>
                <Typography sx={{ opacity: 0.5 }}>No results found. Start typing to see your history!</Typography>
            </Box>
        )}

        <style>{`
            .scrollable-container::-webkit-scrollbar {
                width: 6px;
            }
            .scrollable-container::-webkit-scrollbar-track {
                background: rgba(255, 255, 255, 0.02);
                border-radius: 10px;
            }
            .scrollable-container::-webkit-scrollbar-thumb {
                background: ${({ theme }) => theme.typeBoxText}40;
                border-radius: 10px;
            }
            .scrollable-container::-webkit-scrollbar-thumb:hover {
                background: ${({ theme }) => theme.typeBoxText}70;
            }
        `}</style>
    </div>
  );
};

export default TableUserData;
