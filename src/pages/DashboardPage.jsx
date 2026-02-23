import React from 'react';
import {
    FiDollarSign, FiShoppingBag, FiUsers, FiTrendingUp,
    FiArrowUp, FiArrowDown, FiClock, FiMapPin
} from 'react-icons/fi';

const STATS = [
    { title: '₹48,250', subtitle: "Today's Revenue", icon: FiDollarSign, color: 'orange', change: '+12%', up: true },
    { title: '156', subtitle: 'Total Orders', icon: FiShoppingBag, color: 'blue', change: '+8%', up: true },
    { title: '42', subtitle: 'Active Customers', icon: FiUsers, color: 'green', change: '+5%', up: true },
    { title: '18', subtitle: 'Tables Occupied', icon: FiMapPin, color: 'red', change: '-2', up: false },
];

const RECENT_ORDERS = [
    { id: 'ORD-2041', table: 'T-05', items: 3, total: 1250, status: 'preparing', time: '2 min ago' },
    { id: 'ORD-2040', table: 'T-12', items: 5, total: 2800, status: 'pending', time: '5 min ago' },
    { id: 'ORD-2039', table: 'T-03', items: 2, total: 680, status: 'served', time: '12 min ago' },
    { id: 'ORD-2038', table: 'T-08', items: 4, total: 1920, status: 'completed', time: '18 min ago' },
    { id: 'ORD-2037', table: 'T-01', items: 1, total: 350, status: 'completed', time: '25 min ago' },
];

const REVENUE_DATA = [
    { day: 'Mon', val: 65 }, { day: 'Tue', val: 80 }, { day: 'Wed', val: 55 },
    { day: 'Thu', val: 90 }, { day: 'Fri', val: 100 }, { day: 'Sat', val: 75 },
    { day: 'Sun', val: 85 },
];

const TOP_ITEMS = [
    { name: 'Butter Chicken', orders: 48, revenue: '₹24,960' },
    { name: 'Chicken Biryani', orders: 42, revenue: '₹17,640' },
    { name: 'Paneer Tikka', orders: 36, revenue: '₹13,680' },
    { name: 'Gulab Jamun', orders: 30, revenue: '₹5,400' },
    { name: 'Mango Lassi', orders: 28, revenue: '₹5,040' },
];

export default function DashboardPage() {
    return (
        <div>
            {/* Stats */}
            <div className="stats-grid">
                {STATS.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div className="stat-card" key={i}>
                            <div className={`stat-icon ${stat.color}`}><Icon size={22} /></div>
                            <div className="stat-info">
                                <h3>{stat.title}</h3>
                                <p>{stat.subtitle}</p>
                                <span className={`stat-change ${stat.up ? 'up' : 'down'}`}>
                                    {stat.up ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />}
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Charts */}
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Weekly Revenue</h3>
                    <div className="mini-chart">
                        {REVENUE_DATA.map((d, i) => (
                            <div key={i} className="chart-bar-wrapper">
                                <div className="chart-bar" style={{ height: `${d.val}%` }}></div>
                                <span className="chart-label">{d.day}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="chart-card">
                    <h3>Top Selling Items</h3>
                    <div className="top-items-list">
                        {TOP_ITEMS.map((item, i) => (
                            <div key={i} className="top-item">
                                <span className="top-item-rank">{i + 1}</span>
                                <div className="top-item-info">
                                    <h4>{item.name}</h4>
                                    <p>{item.orders} orders</p>
                                </div>
                                <span className="top-item-count">{item.revenue}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Orders */}
            <div className="data-card">
                <div className="data-card-header">
                    <h3>Recent Orders</h3>
                    <button className="btn btn-outline">View All</button>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Table</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {RECENT_ORDERS.map(order => (
                            <tr key={order.id}>
                                <td style={{ fontWeight: 600 }}>{order.id}</td>
                                <td>{order.table}</td>
                                <td>{order.items}</td>
                                <td style={{ fontWeight: 600 }}>₹{order.total}</td>
                                <td><span className={`status-badge ${order.status}`}>{order.status}</span></td>
                                <td style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{order.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
