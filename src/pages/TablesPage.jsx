import React from 'react';
import { FiPlus, FiUsers, FiClock, FiCheckCircle, FiMapPin } from 'react-icons/fi';

const TABLES = [
    { id: 1, name: 'T-01', seats: 2, status: 'available' },
    { id: 2, name: 'T-02', seats: 4, status: 'occupied', order: 'ORD-2041' },
    { id: 3, name: 'T-03', seats: 4, status: 'occupied', order: 'ORD-2039' },
    { id: 4, name: 'T-04', seats: 6, status: 'available' },
    { id: 5, name: 'T-05', seats: 2, status: 'occupied', order: 'ORD-2040' },
    { id: 6, name: 'T-06', seats: 4, status: 'reserved' },
    { id: 7, name: 'T-07', seats: 8, status: 'available' },
    { id: 8, name: 'T-08', seats: 4, status: 'occupied', order: 'ORD-2038' },
    { id: 9, name: 'T-09', seats: 2, status: 'available' },
    { id: 10, name: 'T-10', seats: 6, status: 'reserved' },
    { id: 11, name: 'T-11', seats: 4, status: 'available' },
    { id: 12, name: 'T-12', seats: 2, status: 'occupied', order: 'ORD-2042' },
];

const getStatusIcon = (status) => {
    switch (status) {
        case 'available': return <FiCheckCircle size={28} style={{ color: 'var(--success)' }} />;
        case 'occupied': return <FiUsers size={28} style={{ color: 'var(--primary)' }} />;
        case 'reserved': return <FiClock size={28} style={{ color: 'var(--warning)' }} />;
        default: return null;
    }
};

export default function TablesPage() {
    const available = TABLES.filter(t => t.status === 'available').length;
    const occupied = TABLES.filter(t => t.status === 'occupied').length;
    const reserved = TABLES.filter(t => t.status === 'reserved').length;

    return (
        <div>
            <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
                <div className="stat-card">
                    <div className="stat-icon green"><FiCheckCircle size={22} /></div>
                    <div className="stat-info"><h3>{available}</h3><p>Available</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon orange"><FiUsers size={22} /></div>
                    <div className="stat-info"><h3>{occupied}</h3><p>Occupied</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon yellow"><FiClock size={22} /></div>
                    <div className="stat-info"><h3>{reserved}</h3><p>Reserved</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon blue"><FiMapPin size={22} /></div>
                    <div className="stat-info"><h3>{TABLES.length}</h3><p>Total Tables</p></div>
                </div>
            </div>

            <div className="data-card">
                <div className="data-card-header">
                    <h3>Table Layout</h3>
                    <button className="btn btn-primary"><FiPlus size={16} /> Add Table</button>
                </div>
                <div className="table-map">
                    {TABLES.map(table => (
                        <div key={table.id} className={`table-tile ${table.status}`}>
                            {getStatusIcon(table.status)}
                            <h4>{table.name}</h4>
                            <p>{table.seats} seats · {table.status}</p>
                            {table.order && <p style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 600, marginTop: '0.25rem' }}>{table.order}</p>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
