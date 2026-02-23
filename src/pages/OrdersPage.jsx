import React, { useState } from 'react';
import { FiFilter, FiEye, FiCheck, FiX } from 'react-icons/fi';

const ORDERS = [
    { id: 'ORD-2041', table: 'T-05', items: ['Butter Chicken x1', 'Naan x2'], total: 1250, status: 'preparing', time: '7:32 PM' },
    { id: 'ORD-2040', table: 'T-12', items: ['Biryani x2', 'Raita x2', 'Lassi x1'], total: 2800, status: 'pending', time: '7:28 PM' },
    { id: 'ORD-2039', table: 'T-03', items: ['Paneer Tikka x1', 'Lime Soda x1'], total: 680, status: 'served', time: '7:15 PM' },
    { id: 'ORD-2038', table: 'T-08', items: ['Salmon Steak x1', 'Risotto x1', 'Cake x2'], total: 3450, status: 'completed', time: '7:05 PM' },
    { id: 'ORD-2037', table: 'T-01', items: ['Chilli Chicken x1'], total: 380, status: 'completed', time: '6:55 PM' },
    { id: 'ORD-2036', table: 'T-15', items: ['Rogan Josh x1', 'Biryani x1', 'Gulab Jamun x2'], total: 1880, status: 'cancelled', time: '6:42 PM' },
];

export default function OrdersPage() {
    const [filter, setFilter] = useState('all');
    const filtered = filter === 'all' ? ORDERS : ORDERS.filter(o => o.status === filter);

    return (
        <div>
            <div className="tabs">
                {['all', 'pending', 'preparing', 'served', 'completed', 'cancelled'].map(f => (
                    <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            <div className="data-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Table</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Time</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(order => (
                            <tr key={order.id}>
                                <td style={{ fontWeight: 600 }}>{order.id}</td>
                                <td>{order.table}</td>
                                <td style={{ fontSize: '0.82rem', maxWidth: '200px' }}>{order.items.join(', ')}</td>
                                <td style={{ fontWeight: 600 }}>₹{order.total}</td>
                                <td><span className={`status-badge ${order.status}`}>{order.status}</span></td>
                                <td style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{order.time}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-outline" style={{ padding: '0.35rem 0.6rem' }}><FiEye size={14} /></button>
                                        {order.status === 'pending' && (
                                            <button className="btn btn-primary" style={{ padding: '0.35rem 0.6rem' }}><FiCheck size={14} /></button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
