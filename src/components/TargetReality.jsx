import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
} from "recharts";

const data = [
  { month: "Jan", reality: 7, target: 10 },
  { month: "Feb", reality: 6, target: 8 },
  { month: "Mar", reality: 5, target: 12 },
  { month: "Apr", reality: 7, target: 9 },
  { month: "May", reality: 8, target: 14 },
  { month: "Jun", reality: 8, target: 14 },
  { month: "Jul", reality: 8, target: 14 },
];

const TargetReality = () => {
  return (
    <div className="target-card">
      <h3>Target vs Reality</h3>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data}>
          <XAxis dataKey="month" />

          <Bar
            dataKey="reality"
            fill="#14d39a"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="target"
            fill="#facc15"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>

      <div className="target-footer">
        <div>
          <span>Reality Sales</span>
          <h4>8.823</h4>
        </div>

        <div>
          <span>Target Sales</span>
          <h4>12.122</h4>
        </div>
      </div>
    </div>
  );
};

export default TargetReality;