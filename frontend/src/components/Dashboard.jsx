import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="app-container">
            <div className="dashboard-container">
                <div className="dashboard-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <LayoutDashboard className="text-primary" size={32} color="var(--primary)" />
                        <h1 className="dashboard-title">Dashboard</h1>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/home" className="btn-primary" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', width: 'auto', padding: '0.5rem 1rem' }}>
                            <LayoutDashboard size={18} />
                            Employee Management
                        </Link>
                        <button onClick={logout} className="btn-logout" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                </div>

                <div className="user-profile-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '1.5rem' }}>
                        <div style={{
                            width: '64px', height: '64px', borderRadius: '50%',
                            background: 'var(--gradient-mixed)', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '1.5rem', fontWeight: 'bold'
                        }}>
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--dark)' }}>Welcome back, {user?.name}!</h2>
                            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Manage your account and settings</p>
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <ShieldCheck size={20} color="var(--secondary)" />
                            Account Details
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', backgroundColor: '#F9FAFB', padding: '1.5rem', borderRadius: '12px' }}>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Full Name</p>
                                <p style={{ fontWeight: '500' }}>{user?.name}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Email Address</p>
                                <p style={{ fontWeight: '500' }}>{user?.email}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Account Role</p>
                                <span style={{
                                    display: 'inline-block', padding: '4px 12px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '600',
                                    backgroundColor: user?.role === 'admin' ? '#FEF3C7' : '#DBEAFE',
                                    color: user?.role === 'admin' ? '#D97706' : '#2563EB'
                                }}>
                                    {user?.role?.toUpperCase() || 'USER'}
                                </span>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Status</p>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: '500', color: 'var(--secondary)' }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--secondary)' }}></span>
                                    Active & Authenticated
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
