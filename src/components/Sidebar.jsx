import {
  FaChartPie,
  FaChartBar,
  FaShoppingCart,
  FaBox,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <>
      <div className="logo-section">
        <h2>Dabang</h2>
      </div>

      <ul className="sidebar-menu">
        <li className="active-menu">
          <FaChartPie />
          <span>Dashboard</span>
        </li>

        <li>
          <FaChartBar />
          <span>Leaderboard</span>
        </li>

        <li>
          <FaShoppingCart />
          <span>Order</span>
        </li>

        <li>
          <FaBox />
          <span>Products</span>
        </li>

        <li>
          <FaChartBar />
          <span>Sales Report</span>
        </li>

        <li>
          <FaEnvelope />
          <span>Messages</span>
        </li>

        <li>
          <FaCog />
          <span>Settings</span>
        </li>

        <li>
          <FaSignOutAlt />
          <span>Sign Out</span>
        </li>
      </ul>

      <div className="pro-card">
        <h3>Dabang Pro</h3>
        <p>Get access to all features</p>
        <button>Get Pro</button>
      </div>
    </>
  );
};

export default Sidebar;