import React from 'react';
import {
    FiDollarSign, FiTrendingUp, FiShoppingBag, FiUsers,
    FiDownload, FiCalendar
} from 'react-icons/fi';

const MONTHLY_DATA = [
    { month: 'Jan', revenue: 285000 },
    { month: 'Feb', revenue: 312000 },
    { month: 'Mar', revenue: 298000 },
    { month: 'Apr', revenue: 345000 },
    { month: 'May', revenue: 378000 },
    { month: 'Jun', revenue: 356000 },
];

const maxRevenue = Math.max(...MONTHLY_DATA.map(d => d.revenue));

export default function ReportsPage() {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div className="tabs" style={{ margin: 0 }}>
                    <button className="tab active">This Month</button>
                    <button className="tab">Last Month</button>
                    <button className="tab">Custom</button>
                </div>
                <button className="btn btn-outline"><FiDownload size={16} /> Export GST Report</button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon orange"><FiDollarSign size={22} /></div>
                    <div className="stat-info"><h3>₹3,56,000</h3><p>Total Revenue</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon blue"><FiShoppingBag size={22} /></div>
                    <div className="stat-info"><h3>4,280</h3><p>Total Orders</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green"><FiTrendingUp size={22} /></div>
                    <div className="stat-info"><h3>₹832</h3><p>Avg. Order Value</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon yellow"><FiUsers size={22} /></div>
                    <div className="stat-info"><h3>1,840</h3><p>Unique Customers</p></div>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Monthly Revenue Trend</h3>
                    <div className="mini-chart" style={{ height: '180px' }}>
                        {MONTHLY_DATA.map((d, i) => (
                            <div key={i} className="chart-bar-wrapper">
                                <div className="chart-bar" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}></div>
                                <span className="chart-label">{d.month}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="chart-card">
                    <h3>GST Summary</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>CGST (2.5%)</span>
                            <span style={{ fontWeight: 700 }}>₹8,900</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>SGST (2.5%)</span>
                            <span style={{ fontWeight: 700 }}>₹8,900</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--primary-pale)', borderRadius: 'var(--radius-sm)' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Total GST</span>
                            <span style={{ fontWeight: 800, color: 'var(--primary)' }}>₹17,800</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="data-card">
                <div className="data-card-header">
                    <h3>Category-wise Revenue</h3>
                </div>
                <table className="data-table">
                    <thead>
                        <tr><th>Category</th><th>Orders</th><th>Revenue</th><th>% Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ fontWeight: 600 }}>Main Course</td><td>1,240</td><td>₹1,28,000</td><td>36%</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Biryani</td><td>980</td><td>₹82,000</td><td>23%</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Starters</td><td>720</td><td>₹56,000</td><td>16%</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Beverages</td><td>640</td><td>₹38,000</td><td>11%</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Desserts</td><td>420</td><td>₹32,000</td><td>9%</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Signature</td><td>280</td><td>₹20,000</td><td>5%</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
