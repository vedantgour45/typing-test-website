import React from "react";
import { useTheme } from "../Context/ThemeContext";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Tooltip as MuiTooltip } from "@mui/material";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Insights = ({ data }) => {
  const { theme } = useTheme();

  if (!data || data.length === 0) return null;

  const wpmArr = data.map((d) => d.wpm);
  const maxWpm = Math.max(...wpmArr);
  const avgWpm = Math.floor(wpmArr.reduce((a, b) => a + b, 0) / wpmArr.length);
  
  const accArr = data.map((d) => d.accuracy);
  const avgAcc = Math.floor(accArr.reduce((a, b) => a + b, 0) / accArr.length);

  const getRank = (speed) => {
    if (speed >= 100) return "Master Typist 👑";
    if (speed >= 75) return "Pro Typist ⚡";
    if (speed >= 50) return "Fast Typist 🏃";
    if (speed >= 30) return "Average Typist 🚶";
    return "Beginner Typist 🐢";
  };

  const getAccuracyMessage = (acc) => {
    if (acc >= 95) return "Incredible!";
    if (acc >= 90) return "Very Accurate";
    return "Keep practicing!";
  };

  const bins = { "< 30": 0, "30-50": 0, "50-75": 0, "75-100": 0, "> 100": 0 };
  wpmArr.forEach((w) => {
    if (w < 30) bins["< 30"]++;
    else if (w < 50) bins["30-50"]++;
    else if (w < 75) bins["50-75"]++;
    else if (w < 100) bins["75-100"]++;
    else bins["> 100"]++;
  });

  const barData = {
    labels: Object.keys(bins),
    datasets: [
      {
        label: "Tests",
        data: Object.values(bins),
        backgroundColor: `${theme.typeBoxText}CC`,
        borderColor: theme.typeBoxText,
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'WPM Distribution',
        color: theme.textColor,
        font: { size: 16, family: "'Inter', sans-serif", weight: 'bold' }
      }
    },
    scales: {
      y: { ticks: { stepSize: 1, color: theme.textColor, font: { size: 11 } }, grid: { display: false } },
      x: { ticks: { color: theme.textColor, font: { size: 11 } }, grid: { display: false } }
    }
  };

  const cardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(10px)',
    border: `1px solid ${theme.typeBoxText}15`,
    borderRadius: '24px',
    padding: '2.2rem', // Increased padding
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)'
  };

  const statBoxStyle = {
    padding: '1.5rem', // Increased padding
    background: 'rgba(0,0,0,0.02)',
    borderRadius: '20px',
    borderBottom: `4px solid ${theme.typeBoxText}`, // Switched to borderBottom for better centering look
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center', // Centered horizontally
    justifyContent: 'center',
    textAlign: 'center'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      {/* Row 1: Current Rank, Total Tests, Avg Speed */}
      <div style={cardStyle}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          <div style={statBoxStyle}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.9rem', opacity: 0.6, width: '100%' }}>
              Current Rank
              <MuiTooltip title={<div style={{ padding: '5px' }}>• Master: 100+ | • Pro: 75+ | • Fast: 50+ | • Avg: 30+</div>} arrow placement="top">
                <InfoOutlinedIcon style={{ fontSize: '1rem', cursor: 'help' }} />
              </MuiTooltip>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, marginTop: '10px', color: theme.textColor }}>{getRank(avgWpm)}</div>
          </div>

          <div style={statBoxStyle}>
            <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Total Tests</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 900, marginTop: '5px', color: theme.typeBoxText }}>{data.length}</div>
          </div>

          <div style={statBoxStyle}>
            <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Average Speed</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 900, marginTop: '5px', color: theme.typeBoxText }}>{avgWpm} <span style={{fontSize: '1rem', color: theme.textColor, fontWeight: 700}}>WPM</span></div>
          </div>
        </div>
      </div>

      {/* Row 2: Top Speed, Avg Accuracy + Bar Graph */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '1.5rem', width: '100%' }}>
        {/* Left Col: Stat Boxes */}
        <div style={cardStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center' }}>
                <div style={statBoxStyle}>
                    <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Top Speed</div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 900, marginTop: '5px', color: theme.typeBoxText }}>{maxWpm} <span style={{fontSize: '1.2rem', color: theme.textColor, fontWeight: 700}}>WPM</span></div>
                </div>
                <div style={statBoxStyle}>
                    <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Average Accuracy</div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 900, marginTop: '5px', color: theme.typeBoxText }}>{avgAcc}<span style={{fontSize: '1.2rem', color: theme.textColor, fontWeight: 700}}>%</span></div>
                    <div style={{ fontSize: '0.85rem', marginTop: '6px', opacity: 0.6, fontWeight: 700 }}>{getAccuracyMessage(avgAcc)}</div>
                </div>
            </div>
        </div>

        {/* Right Col: Bar Graph */}
        <div style={cardStyle}>
          <div style={{ width: '100%', height: '280px' }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
