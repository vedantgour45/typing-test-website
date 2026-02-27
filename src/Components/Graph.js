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
  Filler
);

const Graph = ({ graphData }) => {
  const { theme } = useTheme();

  return (
    <>
      <Line
        data={{
          labels: graphData.map((i) => i[0]),
          datasets: [
            {
              data: graphData.map((i) => i[1]),
              label: "Words Per Minute",
              borderColor: theme.typeBoxText,
              backgroundColor: `${theme.typeBoxText}33`,
              fill: true,
              tension: 0.4, // curve the lines
              pointBackgroundColor: theme.typeBoxText,
              pointBorderColor: theme.background,
              pointBorderWidth: 2,
              pointRadius: 4,
              pointHoverRadius: 6,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: {
              display: true,
              labels: {
                color: theme.textColor,
                font: {
                  size: 14,
                  family: "'Inter', sans-serif"
                }
              }
            },
            tooltip: {
                backgroundColor: theme.background,
                titleColor: theme.textColor,
                bodyColor: theme.textColor,
                borderColor: theme.typeBoxText,
                borderWidth: 1,
            }
          },
          scales: {
            x: {
              grid: {
                display: false,
              },
              ticks: {
                  color: theme.textColor
              }
            },
            y: {
              grid: {
                color: `${theme.textColor}22`,
                borderDash: [5, 5]
              },
              ticks: {
                color: theme.textColor
              },
              beginAtZero: true
            },
          },
        }}
      />
    </>
  );
};

export default Graph;
