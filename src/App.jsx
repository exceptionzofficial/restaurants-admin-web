import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import {
  FiGrid, FiShoppingBag, FiList, FiUsers, FiMapPin,
  FiPackage, FiBarChart2, FiSettings, FiLogOut, FiBell,
  FiSearch, FiMenu, FiX, FiCreditCard, FiTag, FiCalendar
} from 'react-icons/fi';
import './App.css';

import DashboardPage from './pages/DashboardPage';
import OrdersPage from './pages/OrdersPage';
import MenuManagementPage from './pages/MenuManagementPage';
import TablesPage from './pages/TablesPage';
import InventoryPage from './pages/InventoryPage';
import ReportsPage from './pages/ReportsPage';
import StaffPage from './pages/StaffPage';
import SettingsPage from './pages/SettingsPage';

const NAV_ITEMS = [
  { section: 'Main' },
  { path: '/', label: 'Dashboard', icon: FiGrid },
  { path: '/orders', label: 'Orders', icon: FiShoppingBag, badge: '12' },
  { path: '/menu', label: 'Menu Management', icon: FiList },
  { path: '/tables', label: 'Table Management', icon: FiMapPin },
  { section: 'Management' },
  { path: '/inventory', label: 'Inventory', icon: FiPackage },
  { path: '/staff', label: 'Staff', icon: FiUsers },
  { path: '/reports', label: 'Reports & Analytics', icon: FiBarChart2 },
  { section: 'System' },
  { path: '/settings', label: 'Settings', icon: FiSettings },
];

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getPageTitle = () => {
    const item = NAV_ITEMS.find(n => n.path === location.pathname);
    return item ? item.label : 'Dashboard';
  };

  return (
    <div className="admin-layout">
      {/* Sidebar Overlay (mobile) */}
      <div className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo"><FiGrid /></div>
          <div className="brand-info">
            <h2>DineFlow</h2>
            <p>Admin Panel</p>
          </div>
          <button className="sidebar-close-btn" onClick={() => setSidebarOpen(false)} style={{
            display: sidebarOpen ? 'flex' : 'none',
            marginLeft: 'auto', background: 'none', border: 'none',
            color: 'var(--text-sidebar)', cursor: 'pointer'
          }}>
            <FiX size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item, idx) => {
            if (item.section) {
              return <div key={idx} className="nav-section-title">{item.section}</div>;
            }
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => { navigate(item.path); setSidebarOpen(false); }}
              >
                <Icon />
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="user-avatar">HG</div>
            <div className="user-info">
              <h4>Hari Prasath</h4>
              <p>Owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="main-area">
        <header className="top-header">
          <div className="header-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(true)}>
              <FiMenu size={20} />
            </button>
            <h1 className="page-title">{getPageTitle()}</h1>
          </div>
          <div className="header-right">
            <button className="header-icon-btn"><FiSearch size={18} /></button>
            <button className="header-icon-btn">
              <FiBell size={18} />
              <span className="notif-dot"></span>
            </button>
          </div>
        </header>

        <div className="content-area">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/menu" element={<MenuManagementPage />} />
            <Route path="/tables" element={<TablesPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/staff" element={<StaffPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
