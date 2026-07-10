import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale);

function StatsChart({ stats }) {
  const data = {
    labels: ["Students", "Teachers", "Payments", "Attendance", "Results"],
    datasets: [
      {
        label: "School Statistics",
        data: [
          stats.students || 0,
          stats.teachers || 0,
          stats.payments || 0,
          stats.attendance || 0,
          stats.results || 0,
        ],
      },
    ],
  };

  return <Bar data={data} />;
}

export default StatsChart;