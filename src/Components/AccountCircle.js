import React from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import { useTheme } from "../Context/ThemeContext";
import { auth } from "../firebaseConfig";
import { toast } from "react-toastify";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
import { Tooltip, Avatar } from "@mui/material";
import md5 from "md5";

const AccountCircle = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [user] = useAuthState(auth);

  const handleProfileClick = () => {
    if (user) {
      navigate("/user");
    }
  };

  const logout = () => {
    auth
      .signOut()
      .then((res) => {
        toast.success("Logged Out Successfully", {
          position: "top-center",
          autoClose: 3000,
          className: "toast-message",
        });
        navigate("/");
      })
      .catch((err) => {
        toast.error("Something Went Wrong, Try Again!", {
          position: "top-center",
          autoClose: 3000,
          className: "toast-message",
        });
      });
  };

  const getProfileImage = () => {
    if (!user) return null;
    if (user.photoURL) return user.photoURL;

    // Fallback: Generate an initial-based avatar using ui-avatars
    const nameStr = user.displayName || user.email?.split("@")[0] || "User";
    const bgColor = theme.typeBoxText.replace("#", "");
    const color = theme.background.replace("#", "");
    return `https://ui-avatars.com/api/?name=${nameStr}&background=${bgColor}&color=${color}&bold=true&size=128`;
  };

  return (
    <div className="user-and-logout">
      <Tooltip title={"Account"}>
        <span>
          <Avatar
            src={getProfileImage()}
            imgProps={{ referrerPolicy: "no-referrer" }}
            onClick={handleProfileClick}
            sx={{
              cursor: "pointer",
              color: theme.background,
              backgroundColor: theme.typeBoxText,
              width: "45px",
              height: "45px",
              marginRight: "0.5rem",
              border: `2px solid ${theme.typeBoxText}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.1)",
                boxShadow: `0 0 15px ${theme.typeBoxText}40`,
              },
            }}
          />
        </span>
      </Tooltip>

      {user && (
        <span>
          <Tooltip title={"Logout"}>
            <div
              onClick={logout}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                cursor: "pointer",
                background: "rgba(255,0,0,0.1)",
                color: theme.typeBoxText,
                transition: "all 0.3s ease",
              }}
              className="logout-btn-hover"
            >
              <LogoutIcon style={{ transform: "scale(1.2)" }} />
            </div>
          </Tooltip>
        </span>
      )}
    </div>
  );
};

export default AccountCircle;
