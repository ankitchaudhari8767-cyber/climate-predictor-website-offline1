import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

export default function ForecastChart({ forecast }) {
  if (!forecast || forecast.length === 0) {
    return <p className="p-4 text-center">No forecast data available.</p>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">📈 Temperature Forecast</h2>
      <Line
        data={{
          labels: forecast.map((f) => f.date),
          datasets: [
            {
              label: "Temp (°C)",
              data: forecast.map((f) => f.temp),
              borderColor: "#2563eb",
              backgroundColor: "rgba(37, 99, 235, 0.2)",
              tension: 0.3,
              pointBackgroundColor: "#2563eb",
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: true, position: "top" },
          },
        }}
      />
    </div>
  );
}

// import { Line } from "react-chartjs-2";
// import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale } from "chart.js";
// ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale);

// export default function ForecastChart({ forecast }) {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h2 className="text-xl font-semibold mb-2">📈 Temperature Forecast</h2>
//       <Line
//         data={{
//           labels: forecast.map((f) => f.date),
//           datasets: [
//             {
//               label: "Temp (°C)",
//               data: forecast.map((f) => f.temp),
//               borderColor: "blue",
//               fill: false,
//             },
//           ],
//         }}
//       />
//     </div>
//   );
// }