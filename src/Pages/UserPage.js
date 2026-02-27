import React, { useState, useEffect } from "react";
import { auth, db } from "../firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import Graph from "../Components/Graph";
import UserInfo from "./../Components/UserInfo";
import Insights from "../Components/Insights";
import { Link } from "react-router-dom";
import { useTheme } from "../Context/ThemeContext";
import motivationalQuotes from "../Utils/motivationQuotes";

const UserPage = () => {
  const [data, setData] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();
  let { theme } = useTheme();

  const fetchUSerData = () => {
    const resultsRef = db.collection("Results");
    const { uid } = auth.currentUser;
    let tempData = [];
    resultsRef
      .where("userId", "==", uid)
      .orderBy("timeStamp", "desc")
      .get()
      .then((snapshot) => {
        snapshot.docs.forEach((doc) => {
          tempData.push({ ...doc.data() });
        });
        setData(tempData);
        setDataLoading(false);
      });
  };

  useEffect(() => {
    if (!loading && user) {
      fetchUSerData();
    }

    if (!loading && !user) {
      navigate("/");
    }
  }, [loading, user]);

  if (loading || dataLoading) {
    return (
      <div className="center-of-screen">
        <CircularProgress size={"5rem"} style={{color: theme.typeBoxText}}/>
      </div>
    );
  }

  if (!loading && !dataLoading && data.length === 0) {
    return (
      <div className="center-of-screen">
        <div style={{ color: theme.textColor, marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>
            Take some tests then come back!!
        </div>
        <Link to="/" className="back-to-homepage" style={{ padding: '0.8rem 1.5rem', borderRadius: '25px', textTransform: 'uppercase', fontStyle: 'italic', letterSpacing: '1px' }}>
          Back to Homepage &nbsp; &rarr;
        </Link>
      </div>
    );
  }

  return (
    <div className="canvas">
      <UserInfo data={data} totalTests={data.length} />

      <Insights data={data} />
      
      <div className="graph-user-page" style={{ width: '100%', marginTop: '1rem' }}>
        <Graph fullData={data} />
      </div>

      <div className="motivation-quote" style={{ marginTop: '3rem' }}>
        <b>Remember:</b>
        "{
          motivationalQuotes[
            Math.floor(Math.random() * motivationalQuotes.length)
          ]
        }"
      </div>
    </div>
  );
};

export default UserPage;
