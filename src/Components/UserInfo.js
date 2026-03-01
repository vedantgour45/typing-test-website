import React, { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebaseConfig";
import { Link } from "react-router-dom";
import md5 from "md5";
import {
  Avatar,
  Typography,
  Box,
  LinearProgress,
  Chip,
  IconButton,
  TextField,
  Tooltip as MuiTooltip,
} from "@mui/material";
import StarsIcon from "@mui/icons-material/Stars";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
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
      db.collection("Users")
        .doc(user.uid)
        .get()
        .then((doc) => {
          if (doc.exists) {
            const dataDoc = doc.data();
            setUserData(dataDoc);
            setNewName(dataDoc.displayName || user.email.split("@")[0]);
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
      await db.collection("Users").doc(user.uid).set(
        {
          displayName: newName,
        },
        { merge: true },
      );

      setUserData((prev) => ({ ...prev, displayName: newName }));
      setIsEditing(false);
      toast.success("Profile updated!");
    } catch (err) {
      toast.error("Failed to update name");
    }
  };

  const getProfileImage = () => {
    if (!user) return null;
    // Highest priority: Google/Auth Profile picture
    if (user.photoURL) return user.photoURL;
    // Second priority: photoURL saved in database
    if (userData?.photoURL) return userData.photoURL;

    // Fallback: Generate an initial-based avatar using ui-avatars
    const nameStr =
      userData?.displayName || user.email?.split("@")[0] || "User";
    const bgColor = theme.typeBoxText.replace("#", "");
    const color = theme.background.replace("#", "");
    return `https://ui-avatars.com/api/?name=${nameStr}&background=${bgColor}&color=${color}&bold=true&size=128`;
  };

  const nextLevelXp = userData ? Math.pow(userData.level, 2) * 100 : 100;
  const currentLevelXp = userData ? Math.pow(userData.level - 1, 2) * 100 : 0;
  const progressXp = userData
    ? ((userData.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100
    : 0;

  // Derive Stats from data array
  const wpmArr = (data || []).map((d) => d.wpm);
  const maxWpm = wpmArr.length ? Math.max(...wpmArr) : 0;
  const avgWpm = wpmArr.length
    ? Math.floor(wpmArr.reduce((a, b) => a + b, 0) / wpmArr.length)
    : 0;

  const accArr = (data || []).map((d) => d.accuracy);
  const avgAcc = accArr.length
    ? Math.floor(accArr.reduce((a, b) => a + b, 0) / accArr.length)
    : 0;

  const getRank = (speed) => {
    if (speed >= 100) return "Master Typist 👑";
    if (speed >= 75) return "Pro Typist ⚡";
    if (speed >= 50) return "Fast Typist 🏃";
    if (speed >= 30) return "Average Typist 🚶";
    return "Beginner Typist 🐢";
  };

  const statBoxStyle = {
    padding: "0.8rem 1.2rem",
    background: "rgba(0,0,0,0.01)",
    borderRadius: "16px",
    border: `1px solid ${theme.textColor}15`,
    borderLeft: `4px solid ${theme.typeBoxText}`,
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.04)",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    textAlign: "left",
  };

  return (
    <div
      className="user-profile"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "1.5rem",
        padding: "1.5rem 2rem",
        width: "100%",
        borderRadius: "20px",
        border: `1px solid ${theme.textColor}25`,
        background: "rgba(255, 255, 255, 0.02)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
      }}
    >
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          width: "100%",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div
          className="user-info-header-main"
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          <div className="picture">
            <Avatar
              src={getProfileImage()}
              imgProps={{ referrerPolicy: "no-referrer" }}
              sx={{
                width: "min(80px, 20vw)",
                height: "min(80px, 20vw)",
                border: `3px solid ${theme.typeBoxText}`,
                boxShadow: `0 4px 15px ${theme.typeBoxText}20`,
              }}
            />
          </div>
          <div
            className="info"
            style={{ flex: 1, minWidth: "200px", textAlign: "left" }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 0.2 }}
            >
              {isEditing ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <TextField
                    size="small"
                    variant="outlined"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    autoFocus
                    sx={{
                      input: {
                        color: "inherit",
                        fontWeight: 800,
                        fontSize: "1rem",
                        padding: "4px 8px",
                      },
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": { borderColor: theme.typeBoxText },
                      },
                    }}
                  />
                  <IconButton
                    onClick={handleUpdateName}
                    size="small"
                    sx={{ color: "#4caf50" }}
                  >
                    <CheckIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    onClick={() => setIsEditing(false)}
                    size="small"
                    sx={{ color: "#f44336" }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              ) : (
                <>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 900,
                      color: theme.textColor,
                      letterSpacing: "0.5px",
                    }}
                  >
                    {userData?.displayName || user?.email?.split("@")[0]}
                  </Typography>
                  <IconButton
                    onClick={() => setIsEditing(true)}
                    size="small"
                    sx={{ opacity: 0.5 }}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                </>
              )}

              <Chip
                icon={
                  <StarsIcon
                    style={{ color: theme.background }}
                    fontSize="small"
                  />
                }
                label={`Lvl ${userData?.level || 1}`}
                size="small"
                sx={{
                  bgcolor: theme.typeBoxText,
                  color: theme.background,
                  fontWeight: 900,
                  px: 0.5,
                }}
              />
            </Box>
            <Typography
              variant="caption"
              sx={{ opacity: 0.4, fontSize: "0.8rem", mb: 1, display: "block" }}
            >
              Member since{" "}
              {user?.metadata?.creationTime
                ? new Date(user?.metadata?.creationTime).toLocaleDateString(
                    "en-GB",
                  )
                : "-"}
            </Typography>

            {userData && (
              <Box sx={{ width: "100%", maxWidth: "260px" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 0.4,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 800,
                      opacity: 0.5,
                      letterSpacing: "0.5px",
                      fontSize: "0.65rem",
                    }}
                  >
                    EXP PROGRESS
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 800,
                      color: theme.typeBoxText,
                      fontSize: "0.75rem",
                    }}
                  >
                    {userData.xp} / {nextLevelXp} XP
                  </Typography>
                </Box>
                <Box
                  sx={{
                    position: "relative",
                    height: 6,
                    borderRadius: 10,
                    bgcolor: "rgba(255,255,255,0.05)",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      height: "100%",
                      width: `${progressXp}%`,
                      bgcolor: theme.typeBoxText,
                      borderRadius: 10,
                      transition: "width 0.5s ease",
                    }}
                  />
                </Box>
              </Box>
            )}
          </div>
        </div>

        <div className="total-tests">
          <Link
            to="/"
            className="back-to-homepage"
            style={{
              padding: "0.7rem 1.4rem",
              borderRadius: "12px",
              textTransform: "uppercase",
              fontWeight: 800,
              fontSize: "0.75rem",
              letterSpacing: "1px",
              border: `1px solid ${theme.textColor}15`,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.3s ease",
              background: "transparent",
              color: theme.textColor,
              opacity: 0.8,
            }}
          >
            Back to Homepage <ArrowForwardIcon sx={{ fontSize: "1rem" }} />
          </Link>
        </div>
      </div>

      {/* Subtle Divider */}
      <div
        style={{
          width: "100%",
          height: "1px",
          background: `${theme.typeBoxText}15`,
        }}
      ></div>

      {/* Stats Row within Profile Card */}
      <div
        className="profile-stats-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: "0.8rem",
          width: "100%",
        }}
      >
        <div style={statBoxStyle}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: "6px",
              fontSize: "0.75rem",
              opacity: 0.6,
              width: "100%",
            }}
          >
            Current Rank
            <MuiTooltip
              title={
                <div style={{ padding: "5px" }}>
                  • Master: 100+ | • Pro: 75+ | • Fast: 50+ | • Avg: 30+
                </div>
              }
              arrow
              placement="top"
            >
              <InfoOutlinedIcon
                style={{ fontSize: "0.85rem", cursor: "help" }}
              />
            </MuiTooltip>
          </div>
          <div
            style={{
              fontSize: "1rem",
              fontWeight: 900,
              marginTop: "6px",
              color: theme.textColor,
            }}
          >
            {getRank(avgWpm)}
          </div>
        </div>

        <div style={statBoxStyle}>
          <div style={{ fontSize: "0.75rem", opacity: 0.6 }}>Total Tests</div>
          <div
            style={{
              fontSize: "1.5rem",
              fontWeight: 900,
              marginTop: "2px",
              color: theme.typeBoxText,
            }}
          >
            {data?.length || 0}
          </div>
        </div>

        <div style={statBoxStyle}>
          <div style={{ fontSize: "0.75rem", opacity: 0.6 }}>Average Speed</div>
          <div
            style={{
              fontSize: "1.5rem",
              fontWeight: 900,
              marginTop: "2px",
              color: theme.typeBoxText,
            }}
          >
            {avgWpm}{" "}
            <span
              style={{
                fontSize: "0.8rem",
                color: theme.textColor,
                fontWeight: 700,
              }}
            >
              WPM
            </span>
          </div>
        </div>

        <div style={statBoxStyle}>
          <div style={{ fontSize: "0.75rem", opacity: 0.6 }}>Top Speed</div>
          <div
            style={{
              fontSize: "1.5rem",
              fontWeight: 900,
              marginTop: "2px",
              color: theme.typeBoxText,
            }}
          >
            {maxWpm}{" "}
            <span
              style={{
                fontSize: "0.8rem",
                color: theme.textColor,
                fontWeight: 700,
              }}
            >
              WPM
            </span>
          </div>
        </div>

        <div style={statBoxStyle}>
          <div style={{ fontSize: "0.75rem", opacity: 0.6 }}>Avg Accuracy</div>
          <div
            style={{
              fontSize: "1.5rem",
              fontWeight: 900,
              marginTop: "2px",
              color: theme.typeBoxText,
            }}
          >
            {avgAcc}
            <span
              style={{
                fontSize: "0.8rem",
                color: theme.textColor,
                fontWeight: 700,
              }}
            >
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;
