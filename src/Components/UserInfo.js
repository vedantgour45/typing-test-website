import React, { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebaseConfig";
import { Link } from "react-router-dom";
import md5 from "md5";
import { Avatar, Typography, Box, LinearProgress, Chip, IconButton, TextField } from "@mui/material";
import StarsIcon from '@mui/icons-material/Stars';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { toast } from "react-toastify";
import { useTheme } from "../Context/ThemeContext";

const UserInfo = ({ data, totalTests }) => {
  const [user] = useAuthState(auth);
  const [userData, setUserData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const { theme } = useTheme();

  useEffect(() => {
    if (user) {
      db.collection("Users").doc(user.uid).get().then(doc => {
        if (doc.exists) {
            const data = doc.data();
            setUserData(data);
            setNewName(data.displayName || user.email.split('@')[0]);
        }
      });
    }
  }, [user]);

  const handleUpdateName = async () => {
    if (!newName.trim()) {
        toast.error("Name cannot be empty");
        return;
    }
    
    try {
        await db.collection("Users").doc(user.uid).set({
            displayName: newName
        }, { merge: true });
        
        setUserData(prev => ({ ...prev, displayName: newName }));
        setIsEditing(false);
        toast.success("Profile updated!");
    } catch (err) {
        toast.error("Failed to update name");
    }
  };

  const getProfileImage = () => {
    if (!user) return null;
    if (user.photoURL) return user.photoURL;
    if (user.email) {
      const hash = md5(user.email.trim().toLowerCase());
      return `https://www.gravatar.com/avatar/${hash}?d=identicon`;
    }
    return null;
  };

  const nextLevelXp = userData ? Math.pow(userData.level, 2) * 100 : 100;
  const currentLevelXp = userData ? Math.pow(userData.level - 1, 2) * 100 : 0;
  const progressXp = userData ? ((userData.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100 : 0;

  return (
    <div className="user-profile" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '2.5rem',
        width: '100%',
        borderRadius: '24px',
        border: `1px solid ${theme.typeBoxText}30`,
        background: 'rgba(255, 255, 255, 0.03)',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
        <div className="picture">
          <Avatar 
                src={getProfileImage()}
                sx={{
                  width: '110px',
                  height: '110px',
                  border: `4px solid ${theme.typeBoxText}`,
                  boxShadow: `0 8px 25px ${theme.typeBoxText}30`
                }}
            />
        </div>
        <div className="info" style={{ marginLeft: '2.5rem' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
              {isEditing ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TextField
                        size="small"
                        variant="outlined"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        autoFocus
                        sx={{ 
                            input: { color: 'inherit', fontWeight: 800, fontSize: '1.2rem' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: theme.typeBoxText },
                            }
                        }}
                      />
                      <IconButton onClick={handleUpdateName} size="small" sx={{ color: '#4caf50' }}>
                          <CheckIcon />
                      </IconButton>
                      <IconButton onClick={() => setIsEditing(false)} size="small" sx={{ color: '#f44336' }}>
                          <CloseIcon />
                      </IconButton>
                  </Box>
              ) : (
                <>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: theme.textColor }}>
                        {userData?.displayName || user?.email?.split('@')[0]}
                    </Typography>
                    <IconButton onClick={() => setIsEditing(true)} size="small" sx={{ opacity: 0.5 }}>
                        <EditIcon fontSize="small" />
                    </IconButton>
                </>
              )}
              
              <Chip 
                icon={<StarsIcon style={{ color: '#fff' }} />} 
                label={`Lvl ${userData?.level || 1}`} 
                sx={{ bgcolor: theme.typeBoxText, color: theme.background, fontWeight: 900, px: 1 }}
              />
          </Box>
          <Typography variant="body2" sx={{ opacity: 0.5, fontSize: '0.9rem', mb: 2 }}>
             Member since {user?.metadata?.creationTime ? new Date(user?.metadata?.creationTime).toLocaleDateString('en-GB') : '-'}
          </Typography>
          
          {userData && (
            <Box sx={{ width: '280px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, opacity: 0.5, letterSpacing: '1px' }}>EXP PROGRESS</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: theme.typeBoxText }}>{userData.xp} / {nextLevelXp} XP</Typography>
                </Box>
                <Box sx={{ position: 'relative', height: 8, borderRadius: 10, bgcolor: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                    <Box 
                        sx={{ 
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            height: '100%',
                            width: `${progressXp}%`,
                            bgcolor: theme.typeBoxText,
                            borderRadius: 10,
                            transition: 'width 0.5s ease'
                        }} 
                    />
                </Box>
            </Box>
          )}
        </div>
      </div>

      <div style={{ width: '1px', height: '100px', background: 'rgba(255,255,255,0.1)', margin: '0 3rem' }}></div>

      <div className="total-tests" style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" className="back-to-homepage" style={{ 
              padding: '1rem 2rem', 
              borderRadius: '50px', 
              textTransform: 'uppercase', 
              fontWeight: 800,
              fontSize: '0.85rem',
              letterSpacing: '1.5px',
              border: `2px solid ${theme.textColor}20`,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.3s ease',
              background: 'transparent',
              color: theme.textColor
          }}>
            Back to Homepage <ArrowForwardIcon fontSize="small" />
          </Link>
      </div>
    </div>
  );
};

export default UserInfo;
