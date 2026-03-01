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
import motivationalQuotes from "../Utils/motivationQuotes";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const Insights = ({ data }) => {
  const { theme } = useTheme();

  if (!data || data.length === 0) return null;

  const wpmArr = data.map((d) => d.wpm);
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
    layout: { padding: 0 },
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: "WPM Distribution",
        color: theme.textColor,
        font: { size: 15, family: "'Inter', sans-serif", weight: "bold" },
        padding: { top: 0, bottom: 10 },
      },
    },
    scales: {
      y: {
        ticks: { stepSize: 1, color: theme.textColor, font: { size: 10 } },
        grid: { display: false },
      },
      x: {
        ticks: { color: theme.textColor, font: { size: 10 } },
        grid: { display: false },
      },
    },
  };

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    backdropFilter: "blur(10px)",
    border: `1px solid ${theme.textColor}25`,
    borderRadius: "20px",
    padding: "1rem",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1rem",
        width: "100%",
      }}
    >
      <div style={cardStyle}>
        <div style={{ width: "100%", height: "180px" }}>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      <div
        style={{
          ...cardStyle,
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            opacity: 0.7,
            fontSize: "0.95rem",
            fontStyle: "italic",
            lineHeight: 1.6,
            padding: "0 1rem",
            color: theme.textColor,
          }}
        >
          <b
            style={{
              fontStyle: "normal",
              color: theme.typeBoxText,
              fontSize: "1.05rem",
              letterSpacing: "0.5px",
            }}
          >
            Remember:
          </b>
          <br />
          <br />"
          {
            motivationalQuotes[
              Math.floor(Math.random() * motivationalQuotes.length)
            ]
          }
          "
        </div>
      </div>
    </div>
  );
};

export default Insights;
