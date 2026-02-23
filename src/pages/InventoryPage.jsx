import React, { useState } from 'react';
import { FiPlus, FiAlertTriangle, FiEdit2, FiPackage } from 'react-icons/fi';

const INVENTORY = [
    { id: 1, name: 'Basmati Rice', category: 'Grains', stock: 25, unit: 'kg', minStock: 10, status: 'ok' },
    { id: 2, name: 'Chicken Breast', category: 'Meat', stock: 8, unit: 'kg', minStock: 10, status: 'low' },
    { id: 3, name: 'Paneer', category: 'Dairy', stock: 5, unit: 'kg', minStock: 8, status: 'low' },
    { id: 4, name: 'Cooking Oil', category: 'Oils', stock: 15, unit: 'L', minStock: 5, status: 'ok' },
    { id: 5, name: 'Onions', category: 'Vegetables', stock: 30, unit: 'kg', minStock: 10, status: 'ok' },
    { id: 6, name: 'Tomatoes', category: 'Vegetables', stock: 3, unit: 'kg', minStock: 8, status: 'critical' },
    { id: 7, name: 'Cream', category: 'Dairy', stock: 4, unit: 'L', minStock: 5, status: 'low' },
    { id: 8, name: 'Garam Masala', category: 'Spices', stock: 2, unit: 'kg', minStock: 3, status: 'low' },
];

export default function InventoryPage() {
    const [showForm, setShowForm] = useState(false);
    const lowStock = INVENTORY.filter(i => i.status !== 'ok').length;

    return (
        <div>
            <div className="stats-grid" style={{ marginBottom: '1.5rem', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                <div className="stat-card">
                    <div className="stat-icon blue"><FiPackage size={22} /></div>
                    <div className="stat-info"><h3>{INVENTORY.length}</h3><p>Total Items</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon red"><FiAlertTriangle size={22} /></div>
                    <div className="stat-info"><h3>{lowStock}</h3><p>Low Stock Alerts</p></div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green"><FiPackage size={22} /></div>
                    <div className="stat-info"><h3>{INVENTORY.length - lowStock}</h3><p>In Stock</p></div>
                </div>
            </div>

            <div className="data-card">
                <div className="data-card-header">
                    <h3>Inventory Items</h3>
                    <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                        <FiPlus size={16} /> Add Item
                    </button>
                </div>

                {showForm && (
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">Item Name</label>
                            <input className="form-input" placeholder="Enter item name" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select className="form-select">
                                <option>Grains</option><option>Meat</option><option>Dairy</option>
                                <option>Vegetables</option><option>Oils</option><option>Spices</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Current Stock</label>
                            <input className="form-input" type="number" placeholder="0" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Minimum Stock Level</label>
                            <input className="form-input" type="number" placeholder="0" />
                        </div>
                        <div className="form-group full-width" style={{ flexDirection: 'row', gap: '0.5rem' }}>
                            <button className="btn btn-primary">Save</button>
                            <button className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                        </div>
                    </div>
                )}

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Category</th>
                            <th>Current Stock</th>
                            <th>Min. Stock</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {INVENTORY.map(item => (
                            <tr key={item.id}>
                                <td style={{ fontWeight: 600 }}>{item.name}</td>
                                <td>{item.category}</td>
                                <td>{item.stock} {item.unit}</td>
                                <td>{item.minStock} {item.unit}</td>
                                <td>
                                    <span className={`status-badge ${item.status === 'ok' ? 'active' : item.status === 'low' ? 'pending' : 'cancelled'}`}>
                                        {item.status === 'ok' ? 'In Stock' : item.status === 'low' ? 'Low Stock' : 'Critical'}
                                    </span>
                                </td>
                                <td>
                                    <button className="btn btn-outline" style={{ padding: '0.35rem 0.6rem' }}><FiEdit2 size={14} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
