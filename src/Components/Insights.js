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
    if (acc >= 98) return "Incredible Precision!";
    if (acc >= 95) return "Very Accurate";
    if (acc >= 90) return "Good, but focus on fewer errors.";
    return "Try slowing down to improve accuracy.";
  };

  // Group WPM into bins for a bar chart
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
        label: "Number of Tests",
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
        font: { size: 16, family: "'Inter', sans-serif" }
      }
    },
    scales: {
      y: { ticks: { stepSize: 1, color: theme.textColor }, grid: { display: false } },
      x: { ticks: { color: theme.textColor }, grid: { display: false } }
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: `1px solid rgba(255, 255, 255, 0.1)`,
      borderRadius: '20px',
      padding: '2rem',
      margin: '2rem auto',
      width: '100%',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)'
    }}>
      <h2 style={{ margin: 0, textAlign: 'left', color: theme.textColor, opacity: 0.9 }}>
        Performance Insights
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.03)', borderRadius: '15px', borderLeft: `6px solid ${theme.typeBoxText}` }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Current Rank</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '5px', color: theme.textColor }}>{getRank(avgWpm)}</div>
        </div>

        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.03)', borderRadius: '15px', borderLeft: `6px solid ${theme.typeBoxText}` }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Total Tests</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '5px', color: theme.typeBoxText }}>{data.length}</div>
        </div>

        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.03)', borderRadius: '15px', borderLeft: `6px solid ${theme.typeBoxText}` }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Avg Typing Speed</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '5px', color: theme.typeBoxText }}>{avgWpm} <span style={{fontSize: '1rem', color: theme.textColor}}>WPM</span></div>
        </div>

        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.03)', borderRadius: '15px', borderLeft: `6px solid ${theme.typeBoxText}` }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Top Speed</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '5px', color: theme.typeBoxText }}>{maxWpm} <span style={{fontSize: '1rem', color: theme.textColor}}>WPM</span></div>
        </div>

        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.03)', borderRadius: '15px', borderLeft: `6px solid ${theme.typeBoxText}` }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Average Accuracy</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '5px', color: theme.typeBoxText }}>{avgAcc}<span style={{fontSize: '1rem', color: theme.textColor}}>%</span></div>
          <div style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.7 }}>{getAccuracyMessage(avgAcc)}</div>
        </div>
      </div>

      <div style={{ marginTop: '1rem', width: '100%', maxWidth: '600px', margin: '0 auto', height: '250px' }}>
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
};

export default Insights;
