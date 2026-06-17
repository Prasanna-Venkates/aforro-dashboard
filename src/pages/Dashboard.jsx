import "../styles/dashboard.css";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import SalesCards from "../components/SalesCards";
import VisitorInsights from "../components/VisitorInsights";

import TotalRevenue from "../components/TotalRevenue";
import CustomerSatisfaction from "../components/CustomerSatisfaction";
import TargetReality from "../components/TargetReality";

import TopProducts from "../components/TopProducts";
import SalesMapping from "../components/SalesMapping";
import VolumeService from "../components/VolumeService";

import UsersTable from "../components/UsersTable";

const Dashboard = () => {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <main className="main-content">
        <Header />

        <div className="content-section">

          {/* TOP ROW */}

          <div className="top-row">
            <div className="sales-wrapper">
              <SalesCards />
            </div>

            <div className="visitor-wrapper">
              <VisitorInsights />
            </div>
          </div>

          {/* MIDDLE ROW */}

          <div className="middle-row">
            <div className="revenue-wrapper">
              <TotalRevenue />
            </div>

            <div className="customer-wrapper">
              <CustomerSatisfaction />
            </div>

            <div className="target-wrapper">
              <TargetReality />
            </div>
          </div>

          {/* BOTTOM ROW */}

          <div className="bottom-row">
            <div className="products-wrapper">
              <TopProducts />
            </div>

            <div className="mapping-wrapper">
              <SalesMapping />
            </div>

            <div className="volume-wrapper">
              <VolumeService />
            </div>
          </div>

          {/* USERS TABLE */}

          <div className="users-section">
            <UsersTable />
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;