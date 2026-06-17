import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { name: "Jan", volume: 80, service: 40 },
  { name: "Feb", volume: 100, service: 45 },
  { name: "Mar", volume: 80, service: 15 },
  { name: "Apr", volume: 70, service: 20 },
  { name: "May", volume: 55, service: 15 },
  { name: "Jun", volume: 60, service: 30 },
];

const VolumeService = () => {
  return (
    <div className="volume-card">
      <h3>Volume vs Service Level</h3>

      <div className="volume-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barGap={2}
            barCategoryGap="45%"
            margin={{
              top: 10,
              right: 0,
              left: 0,
              bottom: 0,
            }}
          >
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{
                fontSize: 12,
              }}
            />

            <Tooltip />

            <Bar
              dataKey="volume"
              fill="#3B82F6"
              radius={[6, 6, 0, 0]}
              barSize={12}
            />

            <Bar
              dataKey="service"
              fill="#22C55E"
              radius={[6, 6, 0, 0]}
              barSize={12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="volume-divider"></div>

      <div className="volume-footer">
        <div>
          <span style={{ color: "#3B82F6" }}>
            ● Volume
          </span>
          <h4>1,135</h4>
        </div>

        <div>
          <span style={{ color: "#22C55E" }}>
            ● Services
          </span>
          <h4>635</h4>
        </div>
      </div>
    </div>
  );
};

export default VolumeService;