import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", loyal: 290, newUsers: 250, unique: 280 },
  { month: "Feb", loyal: 340, newUsers: 150, unique: 360 },
  { month: "Mar", loyal: 280, newUsers: 180, unique: 330 },
  { month: "Apr", loyal: 220, newUsers: 220, unique: 250 },
  { month: "May", loyal: 210, newUsers: 210, unique: 200 },
  { month: "Jun", loyal: 260, newUsers: 320, unique: 220 },
  { month: "Jul", loyal: 310, newUsers: 360, unique: 280 },
  { month: "Aug", loyal: 300, newUsers: 340, unique: 320 },
  { month: "Sep", loyal: 270, newUsers: 300, unique: 310 },
  { month: "Oct", loyal: 220, newUsers: 250, unique: 290 },
  { month: "Nov", loyal: 170, newUsers: 180, unique: 240 },
  { month: "Dec", loyal: 140, newUsers: 140, unique: 200 },
];

const VisitorInsights = () => {
  return (
    <div className="visitor-card">
      <h3>Visitor Insights</h3>

      <div className="visitor-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 20,
            }}
          >
            <CartesianGrid
              vertical={false}
              horizontal={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Line
              type="monotone"
              dataKey="loyal"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="newUsers"
              stroke="#EF4444"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="unique"
              stroke="#22C55E"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="visitor-legend">
        <span>
          <div className="purple-dot"></div>
          Loyal Customers
        </span>

        <span>
          <div className="red-dot"></div>
          New Customers
        </span>

        <span>
          <div className="green-dot"></div>
          Unique Customers
        </span>
      </div>
    </div>
  );
};

export default VisitorInsights;