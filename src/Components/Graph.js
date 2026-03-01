import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useTheme } from "../Context/ThemeContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

const Graph = ({ graphData, fullData }) => {
  const { theme } = useTheme();

  // If fullData is provided (UserPage), use it for a more detailed chronological view
  // Otherwise fallback to simple graphData (real-time test)
  const isHistory = !!fullData;
  const source = isHistory ? [...fullData].reverse() : graphData;

  const labels = isHistory
    ? source.map((d) => d.timeStamp.toDate().toLocaleDateString("en-GB"))
    : source.map((i) => i[0]);

  const dataPoints = isHistory
    ? source.map((d) => d.wpm)
    : source.map((i) => i[1]);

  const customTooltip = (context) => {
    // Tooltip Element
    let tooltipEl = document.getElementById("chartjs-tooltip");

    // Create element on first render
    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.id = "chartjs-tooltip";
      tooltipEl.style.position = "absolute";
      tooltipEl.style.pointerEvents = "none";
      tooltipEl.style.transition = "all 0.1s ease";
      tooltipEl.style.zIndex = "1000";
      document.body.appendChild(tooltipEl);
    }

    // Hide if no tooltip
    const tooltipModel = context.tooltip;
    if (tooltipModel.opacity === 0) {
      tooltipEl.style.opacity = 0;
      return;
    }

    // Set content if we have data
    if (tooltipModel.body) {
      const index = tooltipModel.dataPoints[0].dataIndex;
      const item = source[index];

      if (isHistory) {
        const date = item.timeStamp.toDate().toLocaleDateString("en-GB");
        const time = item.timeStamp
          .toDate()
          .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

        tooltipEl.innerHTML = `
                <div style="
                    background: ${theme.background};
                    border: 1px solid ${theme.typeBoxText}40;
                    border-left: 4px solid ${theme.typeBoxText};
                    border-radius: 12px;
                    padding: 12px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                    min-width: 180px;
                    font-family: 'Inter', sans-serif;
                    color: ${theme.textColor};
                ">
                    <div style="font-size: 0.6rem; font-weight: 800; opacity: 0.5; margin-bottom: 4px; letter-spacing: 0.5px;">PERFORMANCE CARD</div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 8px;">
                        <span style="font-size: 1.5rem; font-weight: 900; color: ${theme.typeBoxText}; line-height: 1;">${item.wpm} <small style="font-size: 0.7rem; opacity: 0.6;">WPM</small></span>
                        <span style="font-size: 0.8rem; font-weight: 800; background: ${theme.typeBoxText}20; padding: 2px 6px; border-radius: 4px;">${item.accuracy}%</span>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; font-size: 0.65rem; opacity: 0.8; margin-bottom: 8px;">
                        <div style="display: flex; justify-content: space-between; border-right: 1px solid rgba(255,255,255,0.1); padding-right: 4px;"><span>Correct</span> <b>${item.correctCharacters}</b></div>
                        <div style="display: flex; justify-content: space-between; padding-left: 4px;"><span>Incorrect</span> <b>${item.incorrectCharacters}</b></div>
                        <div style="display: flex; justify-content: space-between; border-right: 1px solid rgba(255,255,255,0.1); padding-right: 4px;"><span>Missed</span> <b>${item.missedCharacters}</b></div>
                        <div style="display: flex; justify-content: space-between; padding-left: 4px;"><span>Extra</span> <b>${item.extraCharacters}</b></div>
                    </div>

                    <div style="font-size: 0.6rem; opacity: 0.4; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 6px; display: flex; justify-content: space-between;">
                        <span>${date}</span>
                        <span>${time}</span>
                    </div>
                </div>
            `;
      } else {
        // Simple tooltip for real-time test
        tooltipEl.innerHTML = `
                <div style="background: ${theme.background}; border: 1px solid ${theme.typeBoxText}; border-radius: 8px; padding: 8px; color: ${theme.textColor};">
                    <b>${item[1].toFixed(0)} WPM</b> at ${item[0]}s
                </div>
            `;
      }
    }

    const { offsetLeft: lineLeft, offsetTop: lineTop } = context.chart.canvas;

    // Display, position, and set styles for font
    tooltipEl.style.opacity = 1;
    tooltipEl.style.left = lineLeft + tooltipModel.caretX + "px";
    tooltipEl.style.top = lineTop + tooltipModel.caretY - 10 + "px";
    tooltipEl.style.transform = "translate(-50%, -100%)";
  };

  return (
    <div
      style={{
        padding: "min(1rem, 3vw)",
        background: "rgba(255, 255, 255, 0.02)",
        borderRadius: "24px",
        border: `1px solid ${theme.typeBoxText}10`,
        width: "100%",
        overflow: "hidden",
      }}
    >
      <div style={{ width: "100%", minHeight: "300px" }}>
        <Line
          data={{
            labels: labels,
            datasets: [
              {
                data: dataPoints,
                label: "Words Per Minute",
                borderColor: theme.typeBoxText,
                backgroundColor: `${theme.typeBoxText}15`,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: theme.typeBoxText,
                pointBorderColor: theme.background,
                pointBorderWidth: 2,
                pointRadius: isHistory ? 5 : 3,
                pointHoverRadius: 8,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                enabled: false, // Disable native to use external
                external: customTooltip,
              },
            },
            scales: {
              x: {
                grid: { display: false },
                ticks: {
                  color: theme.textColor,
                  font: { size: 10 },
                  maxRotation: 45,
                  minRotation: 45,
                },
              },
              y: {
                grid: { color: `${theme.textColor}11`, borderDash: [5, 5] },
                ticks: { color: theme.textColor, font: { size: 10 } },
                beginAtZero: true,
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default Graph;
