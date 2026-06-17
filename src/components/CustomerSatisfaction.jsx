import {
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";

const data = [
  { blue: 28, green: 50 },
  { blue: 30, green: 45 },
  { blue: 35, green: 48 },
  { blue: 22, green: 42 },
  { blue: 22, green: 49 },
  { blue: 26, green: 38 },
  { blue: 25, green: 58 },
];

const CustomerSatisfaction = () => {
  return (
    <div className="customer-card">
      <h3>Customer Satisfaction</h3>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <Area
            type="monotone"
            dataKey="green"
            fill="#D1FAE5"
            stroke="none"
          />

          <Line
            type="monotone"
            dataKey="blue"
            stroke="#3B82F6"
            strokeWidth={3}
            dot={false}
          />

          <Line
            type="monotone"
            dataKey="green"
            stroke="#10B981"
            strokeWidth={3}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="customer-footer">
        <div>
          <span>Last Month</span>
          <h4>$3,004</h4>
        </div>

        <div>
          <span>This Month</span>
          <h4>$4,504</h4>
        </div>
      </div>
    </div>
  );
};

export default CustomerSatisfaction;