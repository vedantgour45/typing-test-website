import React from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebaseConfig";
import { Link } from "react-router-dom";
import md5 from "md5";
import { Avatar } from "@mui/material";

const UserInfo = ({ data, totalTests }) => {
  const [user] = useAuthState(auth);
  const wpmSum = data.reduce((acc, elem) => {
    return acc + elem.wpm;
  }, 0);

  let average = Math.floor(wpmSum / totalTests);
  if (isNaN(average)) {
    average = 0;
  }

  const getProfileImage = () => {
    if (!user) return null;
    if (user.photoURL) return user.photoURL;
    if (user.email) {
      const hash = md5(user.email.trim().toLowerCase());
      return `https://www.gravatar.com/avatar/${hash}?d=identicon`;
    }
    return null;
  };

  return (
    <div className="user-profile">
      <div className="user">
        <div className="picture">
          <Avatar 
                src={getProfileImage()}
                style={{
                  width: '120px',
                  height: '120px',
                  margin: 'auto',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
            />
        </div>
        <div className="info">
          <div className="email">
            <b>{user?.email}</b>
          </div>
          <div className="joined-at">
            <b>
              Registered on: <br />
            </b>{" "}
            {user?.metadata?.creationTime}
          </div>
        </div>
      </div>
      <div className="total-tests" style={{ justifyContent: 'center' }}>
          <Link to="/" className="back-to-homepage" style={{ padding: '0.8rem 1.5rem', borderRadius: '25px', textTransform: 'uppercase', fontStyle: 'italic', letterSpacing: '1px' }}>
            Back to Homepage &nbsp; &rarr;
          </Link>
      </div>
    </div>
  );
};

export default UserInfo;
