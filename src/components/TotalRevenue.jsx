import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", online: 15, offline: 14 },
  { day: "Tue", online: 18, offline: 13 },
  { day: "Wed", online: 7, offline: 23 },
  { day: "Thu", online: 16, offline: 8 },
  { day: "Fri", online: 13, offline: 12 },
  { day: "Sat", online: 18, offline: 14 },
  { day: "Sun", online: 22, offline: 12 },
];

const TotalRevenue = () => {
  return (
    <div className="revenue-card">
      <h3>Total Revenue</h3>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <Tooltip />

          <Bar
            dataKey="online"
            fill="#2196f3"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="offline"
            fill="#14d39a"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TotalRevenue;