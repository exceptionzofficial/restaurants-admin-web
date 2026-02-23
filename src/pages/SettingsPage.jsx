import React, { useState } from 'react';
import { FiSave, FiCreditCard, FiGlobe, FiClock, FiPrinter, FiShield } from 'react-icons/fi';

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('general');

    return (
        <div>
            <div className="tabs">
                <button className={`tab ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>General</button>
                <button className={`tab ${activeTab === 'billing' ? 'active' : ''}`} onClick={() => setActiveTab('billing')}>Billing & Tax</button>
                <button className={`tab ${activeTab === 'subscription' ? 'active' : ''}`} onClick={() => setActiveTab('subscription')}>Subscription</button>
                <button className={`tab ${activeTab === 'printer' ? 'active' : ''}`} onClick={() => setActiveTab('printer')}>Printer</button>
            </div>

            {activeTab === 'general' && (
                <div className="data-card">
                    <div className="data-card-header"><h3>Restaurant Information</h3></div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">Restaurant Name</label>
                            <input className="form-input" defaultValue="The Grand Royale" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input className="form-input" defaultValue="+91 98765 43210" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input className="form-input" defaultValue="admin@grandroyale.com" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Opening Hours</label>
                            <input className="form-input" defaultValue="11:00 AM - 11:00 PM" />
                        </div>
                        <div className="form-group full-width">
                            <label className="form-label">Address</label>
                            <textarea className="form-textarea" defaultValue="123 Main Street, Chennai, Tamil Nadu - 600001" />
                        </div>
                        <div className="form-group full-width" style={{ flexDirection: 'row' }}>
                            <button className="btn btn-primary"><FiSave size={16} /> Save Changes</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'billing' && (
                <div className="data-card">
                    <div className="data-card-header"><h3>Tax & Billing Settings</h3></div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">GSTIN</label>
                            <input className="form-input" defaultValue="33AABCU9603R1ZM" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">PAN</label>
                            <input className="form-input" defaultValue="AABCU9603R" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">CGST Rate (%)</label>
                            <input className="form-input" type="number" defaultValue="2.5" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">SGST Rate (%)</label>
                            <input className="form-input" type="number" defaultValue="2.5" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Service Charge (%)</label>
                            <input className="form-input" type="number" defaultValue="0" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Currency</label>
                            <select className="form-select"><option>INR (₹)</option></select>
                        </div>
                        <div className="form-group full-width" style={{ flexDirection: 'row' }}>
                            <button className="btn btn-primary"><FiSave size={16} /> Save</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'subscription' && (
                <div>
                    <div className="data-card" style={{ borderColor: 'var(--primary)', borderWidth: '2px' }}>
                        <div className="data-card-header">
                            <h3>Current Plan</h3>
                            <span className="status-badge active">Active</span>
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '2rem', fontWeight: 800 }}>₹2,999</span>
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>/month</span>
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>Professional Plan</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                {['QR Ordering', 'KOT System', 'Billing & GST', 'Menu Management',
                                    'Table Management', 'Inventory', 'Analytics', 'Staff Management'].map(f => (
                                        <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--success)' }}>
                                            <FiShield size={14} /> {f}
                                        </div>
                                    ))}
                            </div>
                            <div style={{ marginTop: '1.25rem', padding: '0.75rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Next billing date: </span>
                                <span style={{ fontWeight: 600 }}>March 20, 2026</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'printer' && (
                <div className="data-card">
                    <div className="data-card-header"><h3>Printer Configuration</h3></div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">KOT Printer</label>
                            <select className="form-select">
                                <option>Thermal Printer - Kitchen</option>
                                <option>No Printer</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Bill Printer</label>
                            <select className="form-select">
                                <option>Thermal Printer - Counter</option>
                                <option>No Printer</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Paper Size</label>
                            <select className="form-select"><option>80mm</option><option>58mm</option></select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Auto-Print KOT</label>
                            <div className="toggle active"></div>
                        </div>
                        <div className="form-group full-width" style={{ flexDirection: 'row' }}>
                            <button className="btn btn-primary"><FiSave size={16} /> Save</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
