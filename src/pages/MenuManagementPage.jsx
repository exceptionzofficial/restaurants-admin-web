import React, { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi';

const MENU_DATA = [
    { id: 1, name: 'Butter Chicken', category: 'Main Course', price: 520, isVeg: false, available: true },
    { id: 2, name: 'Paneer Tikka', category: 'Starters', price: 380, isVeg: true, available: true },
    { id: 3, name: 'Chicken Biryani', category: 'Biryani', price: 420, isVeg: false, available: true },
    { id: 4, name: 'Truffle Risotto', category: 'Signature', price: 850, isVeg: true, available: true },
    { id: 5, name: 'Salmon Steak', category: 'Signature', price: 1200, isVeg: false, available: false },
    { id: 6, name: 'Gulab Jamun', category: 'Desserts', price: 180, isVeg: true, available: true },
    { id: 7, name: 'Mango Lassi', category: 'Beverages', price: 180, isVeg: true, available: true },
    { id: 8, name: 'Palak Paneer', category: 'Main Course', price: 380, isVeg: true, available: true },
];

export default function MenuManagementPage() {
    const [showForm, setShowForm] = useState(false);
    const [items, setItems] = useState(MENU_DATA);

    const toggleAvail = (id) => {
        setItems(prev => prev.map(i => i.id === id ? { ...i, available: !i.available } : i));
    };

    return (
        <div>
            <div className="data-card">
                <div className="data-card-header">
                    <h3>Menu Items ({items.length})</h3>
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
                                <option>Starters</option>
                                <option>Main Course</option>
                                <option>Biryani</option>
                                <option>Chinese</option>
                                <option>Beverages</option>
                                <option>Desserts</option>
                                <option>Signature</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Price (₹)</label>
                            <input className="form-input" type="number" placeholder="0" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Type</label>
                            <select className="form-select">
                                <option>Veg</option>
                                <option>Non-Veg</option>
                            </select>
                        </div>
                        <div className="form-group full-width">
                            <label className="form-label">Description</label>
                            <textarea className="form-textarea" placeholder="Item description..." />
                        </div>
                        <div className="form-group full-width" style={{ flexDirection: 'row', gap: '0.5rem' }}>
                            <button className="btn btn-primary">Save Item</button>
                            <button className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                        </div>
                    </div>
                )}

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map(item => (
                            <tr key={item.id}>
                                <td style={{ fontWeight: 600 }}>{item.name}</td>
                                <td>{item.category}</td>
                                <td>₹{item.price}</td>
                                <td>
                                    <span style={{ color: item.isVeg ? 'var(--success)' : 'var(--error)', fontWeight: 600, fontSize: '0.82rem' }}>
                                        {item.isVeg ? '● Veg' : '● Non-Veg'}
                                    </span>
                                </td>
                                <td>
                                    <div className={`toggle ${item.available ? 'active' : ''}`} onClick={() => toggleAvail(item.id)}></div>
                                </td>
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
