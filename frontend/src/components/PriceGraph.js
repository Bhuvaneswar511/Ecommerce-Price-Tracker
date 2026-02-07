import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function PriceGraph({ productId }) {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // 🛑 Do not fetch if productId is missing
    if (!productId) {
      setError("Product not selected");
      return;
    }

    const fetchHistory = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/products/price-history/${productId}`,
          {
            headers: {
              Authorization: localStorage.getItem("token"),
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch price history");
        }

        const data = await response.json();
        setHistory(data);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Unable to load price history");
      }
    };

    fetchHistory();
  }, [productId]);

  // Chart data
  const chartData = {
    labels: history.map((item, idx) => `Day ${idx + 1}`),
    datasets: [
      {
        label: "Price (₹)",
        data: history.map((item) => item.price),
        borderColor: "#4285F4",
        backgroundColor: "rgba(66, 133, 244, 0.1)",
        tension: 0.3,
        fill: true,
        pointRadius: 5,
        pointBackgroundColor: "#4285F4",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function (value) {
            return "₹" + value.toLocaleString();
          },
        },
      },
    },
  };

  return (
    <div className="price-graph">
      {/* Error handling */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* No data message */}
      {!error && history.length === 0 && (
        <p>No price history available</p>
      )}

      {/* Chart */}
      {history.length > 0 && (
        <Line data={chartData} options={options} />
      )}
    </div>
  );
}

export default PriceGraph;
