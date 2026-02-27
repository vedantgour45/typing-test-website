import React, { useEffect, useState } from "react";
import { db, auth } from "../firebaseConfig";
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Avatar, CircularProgress, Typography, Box, Button
} from "@mui/material";
import { useTheme } from "../Context/ThemeContext";
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";

const Leaderboard = () => {
  const [loading, setLoading] = useState(true);
  const [topScores, setTopScores] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const { theme } = useTheme();
  const navigate = useNavigate();

  const fetchLeaderboard = async () => {
    try {
      const resultsRef = db.collection("Results");
      const usersRef = db.collection("Users");
      
      const allSnapshot = await resultsRef.orderBy("wpm", "desc").get();
      const allResults = allSnapshot.docs.map(doc => doc.data());

      if (auth.currentUser) {
          const userResults = allResults.filter(r => r.userId === auth.currentUser.uid);
          if (userResults.length > 0) {
              const bestWpm = Math.max(...userResults.map(r => r.wpm));
              const rank = allResults.findIndex(r => r.wpm === bestWpm) + 1;
              setUserRank(rank);
          }
      }

      const leaderboardData = [];
      const userUids = new Set();
      
      allSnapshot.docs.forEach(doc => {
          const data = doc.data();
          if (data.userId && !userUids.has(data.userId) && leaderboardData.length < 15) {
              leaderboardData.push({ id: doc.id, ...data });
              userUids.add(data.userId);
          }
      });

      // Fetch Display Names for these UIDs
      const uidsToFetch = Array.from(userUids);
      const userDocs = await Promise.all(
          uidsToFetch.map(uid => usersRef.doc(uid).get())
      );

      const userMap = {};
      userDocs.forEach(doc => {
          if (doc.exists) {
              userMap[doc.id] = doc.data().displayName;
          }
      });
      
      const finalData = leaderboardData.map(res => ({
          ...res,
          displayName: userMap[res.userId] || res.userId.substring(0, 8) + '...'
      }));
      
      setTopScores(finalData);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching leaderboard:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="center-of-screen" style={{ background: theme.background }}>
        <CircularProgress size={"5rem"} style={{ color: theme.typeBoxText }} />
      </div>
    );
  }

  return (
    <div className="canvas" style={{ background: theme.background, minHeight: '100vh' }}>
      <Header />
      <div style={{ 
          width: '100%', 
          maxWidth: '1000px', // INCREASED WIDTH
          margin: '0 auto',
          background: 'rgba(255, 255, 255, 0.05)', 
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          padding: '2.5rem',
          border: `1px solid ${theme.typeBoxText}20`,
          position: 'relative',
          marginTop: '1rem'
      }}>
        <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem' }}>
          <Button 
              className="back-to-homepage"
              onClick={() => navigate('/home')}
              startIcon={<ArrowBackIcon />}
              style={{ 
                  textTransform: 'none',
                  fontSize: '0.8rem',
                  padding: '0.4rem 1rem',
                  borderRadius: '11px',
                  background: theme.background,
                  color: theme.textColor,
                  border: `1px solid ${theme.textColor}40`,
                  boxShadow: 'rgba(0, 0, 0, 0.1) 0px 4px 12px'
              }}
          >
              Back
          </Button>
        </div>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4, mt: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <EmojiEventsIcon style={{ fontSize: '3.5rem', color: '#ffd700' }} />
                <Typography variant="h3" style={{ fontWeight: 900, color: theme.textColor }}>
                    Global <span style={{ color: theme.typeBoxText }}>Leaderboard</span>
                </Typography>
            </Box>
            
            {userRank && (
                <div style={{ 
                    marginTop: '1rem', 
                    padding: '0.5rem 1.5rem', 
                    borderRadius: '50px', 
                    background: `${theme.typeBoxText}15`,
                    border: `1px solid ${theme.typeBoxText}30`,
                    fontWeight: 700,
                    color: theme.typeBoxText
                }}>
                    Your Global Rank: <span style={{ fontSize: '1.2rem' }}>#{userRank}</span>
                </div>
            )}
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell style={{ fontWeight: 900, color: theme.textColor, opacity: 0.6 }}>RANK</TableCell>
                <TableCell style={{ fontWeight: 900, color: theme.textColor, opacity: 0.6 }}>NAME</TableCell>
                <TableCell style={{ fontWeight: 900, color: theme.textColor, opacity: 0.6 }} align="center">WPM</TableCell>
                <TableCell style={{ fontWeight: 900, color: theme.textColor, opacity: 0.6 }} align="center">ACCURACY</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topScores.map((score, index) => {
                const isCurrentUser = auth.currentUser && score.userId === auth.currentUser.uid;
                const displayName = score.displayName || "Unknown";
                return (
                  <TableRow 
                    key={score.id} 
                    sx={{ 
                        '&:hover': { background: 'rgba(255,255,255,0.03)' }, 
                        borderBottom: `1px solid ${theme.typeBoxText}10`,
                        background: isCurrentUser ? `${theme.typeBoxText}10` : 'transparent'
                    }}
                  >
                    <TableCell style={{ color: theme.textColor, fontWeight: 800 }}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                         <Avatar sx={{ width: 32, height: 32, bgcolor: theme.typeBoxText }}>
                            {displayName.charAt(0).toUpperCase()}
                         </Avatar>
                         <Typography style={{ color: theme.textColor, fontWeight: isCurrentUser ? 800 : 600 }}>
                            {displayName} {isCurrentUser && "(You)"}
                         </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="center" style={{ color: theme.typeBoxText, fontWeight: 900, fontSize: '1.4rem' }}>
                      {score.wpm}
                    </TableCell>
                    <TableCell align="center" style={{ color: theme.textColor, opacity: 0.8 }}>
                      {score.accuracy}%
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};

export default Leaderboard;
