import React, { useEffect, useState } from "react";
import Graph from "./Graph";
import Keyboard from "./Keyboard";
import { auth, db } from "../firebaseConfig";
import { toast } from "react-toastify";
import ReplayIcon from "@mui/icons-material/Replay";
import { Tooltip, LinearProgress, Box, Typography } from "@mui/material";
import { useTestMode } from "../Context/TestModeContext";

const Stats = ({
  wpm,
  accuracy,
  correctChars,
  incorrectChars,
  missedChars,
  extraChars,
  graphData,
  mistakes
}) => {
  const { testTime, suddenDeath } = useTestMode();
  const [xpGained, setXpGained] = useState(0);
  const [currentUserData, setCurrentUserData] = useState(null);

  let timeSet = new Set();
  const newGraphData = graphData.filter((i) => {
    if (!timeSet.has(i[0])) {
      timeSet.add(i[0]);
      return i;
    }
  });

  const calculateXP = () => {
    const base = wpm * (accuracy / 100);
    const timeMultiplier = Math.max(1, testTime / 15);
    const difficultyMultiplier = suddenDeath ? 1.5 : 1.0;
    return Math.floor(base * timeMultiplier * difficultyMultiplier);
  };

  const updateUserData = async (earnedXP) => {
    const { uid } = auth.currentUser;
    const userRef = db.collection("Users").doc(uid);
    
    try {
      const doc = await userRef.get();
      let newData;
      if (doc.exists) {
        const data = doc.data();
        const totalXp = (data.xp || 0) + earnedXP;
        const currentLevel = Math.floor(Math.sqrt(totalXp / 100)) + 1;
        newData = {
          xp: totalXp,
          level: currentLevel,
          totalTests: (data.totalTests || 0) + 1,
          updatedAt: new Date()
        };
      } else {
        // Fallback for legacy users
        newData = {
            displayName: auth.currentUser.email.split('@')[0],
            email: auth.currentUser.email,
            xp: earnedXP,
            level: 1,
            totalTests: 1,
            createdAt: new Date(),
            updatedAt: new Date()
        };
      }
      
      await userRef.set(newData, { merge: true });
      setCurrentUserData(newData);
    } catch (err) {
      console.error("Error updating user data:", err);
    }
  };

  const pushDataToDB = () => {
    if (isNaN(accuracy) || wpm === 0) {
      toast.error("Invalid Test / Type Atleast 1 Word To Get Results", {
        position: "top-center",
        autoClose: 3000,
        className: "toast-message",
      });
      return;
    }

    const earnedXP = calculateXP();
    setXpGained(earnedXP);

    const resultsRef = db.collection("Results");
    const { uid } = auth.currentUser;
    resultsRef
      .add({
        wpm: wpm,
        accuracy: accuracy,
        timeStamp: new Date(),
        correctCharacters: correctChars,
        incorrectCharacters: incorrectChars,
        missedCharacters: missedChars,
        extraCharacters: extraChars,
        userId: uid,
        xpEarned: earnedXP
      })
      .then(() => {
        updateUserData(earnedXP);
        toast.success(`Test Saved! +${earnedXP} XP Gain`, {
          position: "top-center",
          autoClose: 3000,
          className: "toast-message",
        });
      })
      .catch((err) => {
        toast.error("Data not Saved", {
          position: "top-center",
          autoClose: 3000,
          className: "toast-message",
        });
      });
  };

  useEffect(() => {
    if (auth.currentUser) {
      pushDataToDB();
    } else {
      toast.warning("Login to save results & earn XP", {
        position: "top-center",
        autoClose: 3000,
        className: "toast-message",
      });
    }
  }, []);

  const nextLevelXp = currentUserData ? Math.pow(currentUserData.level, 2) * 100 : 100;
  const currentLevelXp = currentUserData ? Math.pow(currentUserData.level - 1, 2) * 100 : 0;
  const progressXp = currentUserData ? ((currentUserData.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100 : 0;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="stats-box" style={{ animation: 'fadeIn 0.5s ease-out' }}>
        <div className="left-stats">
            <div className="subtitle" style={{ fontSize: '3.5rem', fontWeight: 900 }}>
            <span className="title" style={{ fontSize: '1.2rem', marginBottom: '0' }}>WPM</span>
            {wpm}
            </div>
            <div className="subtitle" style={{ fontSize: '2.5rem', fontWeight: 800, color: accuracy > 90 ? '#4caf50' : accuracy > 70 ? '#ff9800' : '#f44336' }}>
            <span className="title" style={{ fontSize: '1.2rem', marginBottom: '0' }}>ACCURACY</span>
            {accuracy}%
            </div>
            
            {currentUserData && (
                <Box sx={{ width: '100%', mt: 3, mb: 3 }}>
                    <Typography variant="body2" color="inherit" sx={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, mb: 1 }}>
                        <span>LEVEL {currentUserData.level}</span>
                        <span style={{ opacity: 0.6 }}>{xpGained} XP Gained</span>
                    </Typography>
                    <LinearProgress 
                        variant="determinate" 
                        value={progressXp} 
                        sx={{ 
                            height: 10, 
                            borderRadius: 5, 
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': {
                                bgcolor: '#ff7b00',
                                borderRadius: 5
                            }
                        }} 
                    />
                </Box>
            )}

            <span className="title" style={{ marginTop: '1rem' }}>CHARACTERS</span>
            <div className="chars" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.9rem' }}>
            <div>Correct: <b>{correctChars}</b></div>
            <div>Incorrect: <b>{incorrectChars}</b></div>
            <div>Missed: <b>{missedChars}</b></div>
            <div>Extra: <b>{extraChars}</b></div>
            </div>
            
            <div className="reload-btn" onClick={() => window.location.reload()}>
            <Tooltip title={"Restart Test"}>
                <ReplayIcon fontSize="large" style={{ cursor: "pointer" }} />
            </Tooltip>
            </div>
        </div>
        <div className="right-stats" style={{ padding: '1rem' }}>
            <Graph graphData={newGraphData} />
        </div>
        </div>

        {/* Keyboard Heatmap Section */}
        {Object.keys(mistakes || {}).length > 0 && (
            <div style={{ animation: 'fadeIn 0.8s ease-out' }}>
                <Keyboard mistakes={mistakes} />
            </div>
        )}
        
        <style>{`
            @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
            }
        `}</style>
    </div>
  );
};

export default Stats;
