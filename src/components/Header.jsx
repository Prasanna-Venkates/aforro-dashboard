import { FaSearch, FaBell, FaChevronDown } from "react-icons/fa";

const Header = () => {
  return (
    <div className="header">
      <h1>Dashboard</h1>

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Search here..." />
      </div>

      <div className="header-right">
        <div className="language">
          🇺🇸 <span>Eng (US)</span>
          <FaChevronDown size={10} />
        </div>

        <FaBell className="bell-icon" />

        <div className="profile">
          <img
            src="https://i.pravatar.cc/60"
            alt="profile"
          />

          <div>
            <p>Musfiq</p>
            <small>Admin</small>
          </div>

          <FaChevronDown size={10} />
        </div>
      </div>
    </div>
  );
};

export default Header;