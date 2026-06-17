import {
  FaShoppingBag,
  FaDollarSign,
  FaUsers,
  FaCheckCircle,
  FaDownload,
} from "react-icons/fa";

const cards = [
  {
    title: "Total Sales",
    value: "$1k",
    percent: "+8% from yesterday",
    bgColor: "#FFE2E5",
    iconColor: "#FA5A7D",
    icon: <FaDollarSign />,
  },
  {
    title: "Total Order",
    value: "300",
    percent: "+5% from yesterday",
    bgColor: "#FFF4DE",
    iconColor: "#FF947A",
    icon: <FaShoppingBag />,
  },
  {
    title: "Product Sold",
    value: "5",
    percent: "+1.2% from yesterday",
    bgColor: "#DCFCE7",
    iconColor: "#3CD856",
    icon: <FaCheckCircle />,
  },
  {
    title: "New Customers",
    value: "8",
    percent: "+0.5% from yesterday",
    bgColor: "#F3E8FF",
    iconColor: "#BF83FF",
    icon: <FaUsers />,
  },
];

const SalesCards = () => {
  return (
    <div className="sales-section">
      <div className="sales-top">
        <div className="sales-header">
          <h3>Today's Sales</h3>
          <p>Sales Summary</p>
        </div>

        <button className="export-btn">
          <FaDownload />
          <span>Export</span>
        </button>
      </div>

      <div className="sales-grid">
        {cards.map((card) => (
          <div
            key={card.title}
            className="sales-card"
            style={{ background: card.bgColor }}
          >
            <div
              className="card-icon"
              style={{
                backgroundColor: card.iconColor,
              }}
            >
              {card.icon}
            </div>

            <h2>{card.value}</h2>

            <h4>{card.title}</h4>

            <span className="card-percent">
              {card.percent}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalesCards;