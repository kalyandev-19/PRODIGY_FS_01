import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Users, Briefcase, DollarSign, Phone, Edit, Plus, AlertCircle, CheckCircle, ArrowLeft, Trash2, UserPlus, Mail, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const { user } = useAuth();
    const [employees, setEmployees] = useState([]);
    const [usersList, setUsersList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    // Form state
    const [isEditing, setIsEditing] = useState(false);
    const [isCreatingNewUser, setIsCreatingNewUser] = useState(false);
    const [formData, setFormData] = useState({
        targetUserId: '', // For selecting existing user
        name: '',         // For creating new user
        email: '',        // For creating new user
        password: '',     // For creating new user
        position: '',
        department: '',
        salary: '',
        phoneNumber: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const empRes = await api.get('/employees');
            setEmployees(empRes.data);
            
            if (user.role === 'admin') {
                const usersRes = await api.get('/employees/users');
                setUsersList(usersRes.data);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (employee = null) => {
        if (employee) {
            setFormData({
                targetUserId: employee.user._id,
                name: '',
                email: '',
                password: '',
                position: employee.position,
                department: employee.department,
                salary: employee.salary,
                phoneNumber: employee.phoneNumber || ''
            });
            setIsCreatingNewUser(false);
        } else {
            setFormData({ targetUserId: '', name: '', email: '', password: '', position: '', department: '', salary: '', phoneNumber: '' });
            setIsCreatingNewUser(false);
        }
        setIsEditing(true);
        setError('');
        setSuccess('');
    };

    const handleDelete = async (employeeId) => {
        if (!window.confirm('Are you sure you want to completely delete this person? This action cannot be undone.')) {
            return;
        }
        
        try {
            setError('');
            setSuccess('');
            await api.delete(`/employees/${employeeId}`);
            setSuccess('Person deleted successfully.');
            fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete person');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            if (isCreatingNewUser) {
                await api.post('/employees/add-person', formData);
                setSuccess('New person added successfully!');
            } else {
                await api.post('/employees', formData);
                setSuccess('Employee details saved successfully!');
            }
            setIsEditing(false);
            fetchData(); // Refresh list
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save details');
        }
    };

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;

    return (
        <div className="app-container" style={{ padding: '2rem' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid #E5E7EB', paddingBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link to="/dashboard" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                            <ArrowLeft size={20} />
                        </Link>
                        <h1 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--dark)' }}>Employee Management</h1>
                    </div>
                    {user.role === 'admin' && !isEditing && (
                        <button onClick={() => handleEdit()} className="btn-primary" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto' }}>
                            <Plus size={18} /> Add Employee Details
                        </button>
                    )}
                    {user.role === 'user' && employees.length === 0 && !isEditing && (
                        <button onClick={() => handleEdit()} className="btn-primary" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto' }}>
                            <Plus size={18} /> Create My Profile
                        </button>
                    )}
                </div>

                {error && (
                    <div className="error-message" style={{ marginBottom: '1rem' }}>
                        <AlertCircle size={18} /><span>{error}</span>
                    </div>
                )}
                {success && (
                    <div className="error-message" style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', border: '1px solid rgba(34, 197, 94, 0.2)', marginBottom: '1rem' }}>
                        <CheckCircle size={18} /><span>{success}</span>
                    </div>
                )}

                {isEditing ? (
                    <div style={{ backgroundColor: '#F9FAFB', padding: '1.5rem', borderRadius: '8px', border: '1px solid #E5E7EB' }}>
                        <h2 style={{ fontSize: '1.25rem', marginTop: 0, marginBottom: '1rem' }}>
                            {formData.targetUserId || user.role === 'user' ? 'Edit Details' : 'Add Details'}
                        </h2>
                        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {user.role === 'admin' && !formData.targetUserId && (
                                <div style={{ gridColumn: '1 / -1', marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                        <button 
                                            type="button" 
                                            onClick={() => setIsCreatingNewUser(false)}
                                            style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: !isCreatingNewUser ? '#E0E7FF' : 'white', color: !isCreatingNewUser ? '#4338CA' : 'var(--text-muted)' }}
                                        >
                                            Select Existing User
                                        </button>
                                        <button 
                                            type="button" 
                                            onClick={() => setIsCreatingNewUser(true)}
                                            style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: isCreatingNewUser ? '#E0E7FF' : 'white', color: isCreatingNewUser ? '#4338CA' : 'var(--text-muted)' }}
                                        >
                                            Create New Person
                                        </button>
                                    </div>

                                    {!isCreatingNewUser ? (
                                        <div>
                                            <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Select User</label>
                                            <select 
                                                name="targetUserId" 
                                                value={formData.targetUserId} 
                                                onChange={handleChange} 
                                                required 
                                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #E5E7EB' }}
                                            >
                                                <option value="">-- Select a User --</option>
                                                {usersList.map(u => (
                                                    <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                                                ))}
                                            </select>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                            <div>
                                                <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Full Name</label>
                                                <div className="input-wrapper" style={{ margin: 0 }}>
                                                    <UserPlus className="input-icon" size={18} />
                                                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="input-field" placeholder="E.g. John Doe" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Email Address</label>
                                                <div className="input-wrapper" style={{ margin: 0 }}>
                                                    <Mail className="input-icon" size={18} />
                                                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field" placeholder="E.g. john@example.com" />
                                                </div>
                                            </div>
                                            <div style={{ gridColumn: '1 / -1' }}>
                                                <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Password</label>
                                                <div className="input-wrapper" style={{ margin: 0 }}>
                                                    <Lock className="input-icon" size={18} />
                                                    <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength="6" className="input-field" placeholder="Create a temporary password" />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {user.role === 'admin' && formData.targetUserId && (
                                <div style={{ gridColumn: '1 / -1', marginBottom: '1rem', padding: '1rem', backgroundColor: '#E0E7FF', borderRadius: '8px', color: '#4338CA' }}>
                                    Editing details for selected user.
                                </div>
                            )}

                            <div>
                                <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Position</label>
                                <div className="input-wrapper" style={{ margin: 0 }}>
                                    <Briefcase className="input-icon" size={18} />
                                    <input type="text" name="position" value={formData.position} onChange={handleChange} required className="input-field" placeholder="E.g. Software Engineer" />
                                </div>
                            </div>

                            <div>
                                <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Department</label>
                                <div className="input-wrapper" style={{ margin: 0 }}>
                                    <Briefcase className="input-icon" size={18} />
                                    <input type="text" name="department" value={formData.department} onChange={handleChange} required className="input-field" placeholder="E.g. Engineering" />
                                </div>
                            </div>

                            <div>
                                <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Salary / Pay</label>
                                <div className="input-wrapper" style={{ margin: 0 }}>
                                    <DollarSign className="input-icon" size={18} />
                                    <input type="number" name="salary" value={formData.salary} onChange={handleChange} required={user.role === 'admin'} className="input-field" placeholder="E.g. 75000" disabled={user.role !== 'admin' && formData.salary} title={user.role !== 'admin' && formData.salary ? 'Contact admin to change salary' : ''} />
                                </div>
                            </div>

                            <div>
                                <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Phone Number</label>
                                <div className="input-wrapper" style={{ margin: 0 }}>
                                    <Phone className="input-icon" size={18} />
                                    <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="input-field" placeholder="E.g. 555-1234" />
                                </div>
                            </div>

                            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1.5rem', flex: 1 }}>Save Details</button>
                                <button type="button" onClick={() => setIsEditing(false)} style={{ width: 'auto', padding: '0.5rem 1.5rem', flex: 1, backgroundColor: 'transparent', border: '1px solid #E5E7EB', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div>
                        {employees.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)' }}>No employee details found.</p>
                        ) : (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {employees.map((emp) => (
                                    <div key={emp._id} style={{ border: '1px solid #E5E7EB', borderRadius: '8px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Users size={20} color="var(--primary)" />
                                                {emp.user?.name || 'Unknown User'}
                                                {user.role === 'admin' && <span style={{ fontSize: '0.8rem', backgroundColor: '#E0E7FF', padding: '2px 8px', borderRadius: '12px', color: '#4338CA', marginLeft: '8px' }}>{emp.user?.email}</span>}
                                            </h3>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                <div><strong>Position:</strong> {emp.position}</div>
                                                <div><strong>Department:</strong> {emp.department}</div>
                                                <div><strong>Salary:</strong> ${emp.salary || 0}</div>
                                                <div><strong>Phone:</strong> {emp.phoneNumber || 'N/A'}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => handleEdit(emp)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: '0.5rem' }} title="Edit Employee">
                                                <Edit size={20} />
                                            </button>
                                            {user.role === 'admin' && (
                                                <button onClick={() => handleDelete(emp._id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '0.5rem' }} title="Delete Person">
                                                    <Trash2 size={20} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
