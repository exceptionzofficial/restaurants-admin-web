import React from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiPhone, FiMail } from 'react-icons/fi';

const STAFF = [
    { id: 1, name: 'Ravi Kumar', role: 'Waiter', phone: '9876543210', email: 'ravi@hotel.com', status: 'active', shift: 'Morning' },
    { id: 2, name: 'Priya Sharma', role: 'Kitchen', phone: '9876543211', email: 'priya@hotel.com', status: 'active', shift: 'Morning' },
    { id: 3, name: 'Arun Singh', role: 'Cashier', phone: '9876543212', email: 'arun@hotel.com', status: 'active', shift: 'Evening' },
    { id: 4, name: 'Meena Devi', role: 'Kitchen', phone: '9876543213', email: 'meena@hotel.com', status: 'active', shift: 'Evening' },
    { id: 5, name: 'Suresh Reddy', role: 'Waiter', phone: '9876543214', email: 'suresh@hotel.com', status: 'inactive', shift: 'Night' },
    { id: 6, name: 'Lakshmi R.', role: 'Waiter', phone: '9876543215', email: 'lakshmi@hotel.com', status: 'active', shift: 'Morning' },
];

const roleColors = {
    'Waiter': { bg: '#EFF6FF', color: '#3B82F6' },
    'Kitchen': { bg: '#FFF0EB', color: '#FF6B35' },
    'Cashier': { bg: '#F0FDF4', color: '#22C55E' },
};

export default function StaffPage() {
    return (
        <div>
            <div className="data-card">
                <div className="data-card-header">
                    <h3>Staff Members ({STAFF.length})</h3>
                    <button className="btn btn-primary"><FiPlus size={16} /> Add Staff</button>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Role</th>
                            <th>Contact</th>
                            <th>Shift</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {STAFF.map(s => (
                            <tr key={s.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{
                                            width: 36, height: 36, borderRadius: '50%',
                                            background: roleColors[s.role]?.bg || '#f3f4f6',
                                            color: roleColors[s.role]?.color || '#6b7280',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 700, fontSize: '0.8rem'
                                        }}>
                                            {s.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <span style={{ fontWeight: 600 }}>{s.name}</span>
                                    </div>
                                </td>
                                <td>
                                    <span style={{
                                        background: roleColors[s.role]?.bg, color: roleColors[s.role]?.color,
                                        padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)',
                                        fontSize: '0.78rem', fontWeight: 600
                                    }}>{s.role}</span>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', fontSize: '0.82rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><FiPhone size={12} /> {s.phone}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)' }}><FiMail size={12} /> {s.email}</span>
                                    </div>
                                </td>
                                <td>{s.shift}</td>
                                <td><span className={`status-badge ${s.status}`}>{s.status}</span></td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-outline" style={{ padding: '0.35rem 0.6rem' }}><FiEdit2 size={14} /></button>
                                        <button className="btn btn-outline" style={{ padding: '0.35rem 0.6rem', color: 'var(--error)' }}><FiTrash2 size={14} /></button>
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
