import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplications } from '../../api/apiHandler';
import { VITE_APP_SUCCESS } from '../../app.config';
import Navbar from '../../components/Navbar';

const statusConfig = {
    pending:  { cls: 'bg-warning text-dark', label: 'Pending' },
    approved: { cls: 'bg-success',           label: 'Approved' },
    rejected: { cls: 'bg-danger',            label: 'Rejected' },
};

const UserDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const name = sessionStorage.getItem('Aname');

    useEffect(() => {
        getMyApplications().then((res) => {
            if (res.code == VITE_APP_SUCCESS) setApplications(res.data);
        }).finally(() => setLoading(false));
    }, []);

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container">
                    {/* Welcome Banner */}
                    <div className="welcome-banner">
                        <div>
                            <h4>Welcome back, {name}! 👋</h4>
                            <p>Track your adoption applications below.</p>
                        </div>
                        <Link to="/" className="btn btn-outline-light btn-sm">Browse More Pets</Link>
                    </div>

                    {/* Applications Table */}
                    <div className="d-flex align-items-center justify-content-between mb-3">
                        <h5 className="section-title mb-0">My Adoption Applications</h5>
                        <span className="text-muted">{applications.length} application{applications.length !== 1 ? 's' : ''}</span>
                    </div>

                    {loading ? (
                        <div className="spinner-center"><div className="spinner-border text-secondary" /></div>
                    ) : applications.length === 0 ? (
                        <div className="empty-state">
                            <div style={{ fontSize: '2.5rem' }}>📋</div>
                            <p>You haven't applied for any pets yet.</p>
                            <Link to="/" className="btn btn-dark btn-sm mt-2">Browse Available Pets</Link>
                        </div>
                    ) : (
                        <div className="table-wrapper">
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Pet</th>
                                            <th>Species</th>
                                            <th>Breed</th>
                                            <th>Message</th>
                                            <th>Status</th>
                                            <th>Applied On</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applications.map((app, i) => {
                                            const sc = statusConfig[app.status] || { cls: 'bg-secondary', label: app.status };
                                            return (
                                                <tr key={app._id}>
                                                    <td>{i + 1}</td>
                                                    <td>
                                                        <div className="d-flex align-items-center gap-2">
                                                            <img
                                                                src={app.pet_id?.image_url || 'https://placehold.co/44x44?text=🐾'}
                                                                alt={app.pet_id?.name}
                                                                className="pet-thumb"
                                                            />
                                                            <Link to={`/pet/${app.pet_id?._id}`} style={{ fontWeight: 600, color: '#1a202c' }}>
                                                                {app.pet_id?.name}
                                                            </Link>
                                                        </div>
                                                    </td>
                                                    <td>{app.pet_id?.species}</td>
                                                    <td>{app.pet_id?.breed}</td>
                                                    <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                        {app.message || <span className="text-muted">—</span>}
                                                    </td>
                                                    <td><span className={`badge ${sc.cls}`}>{sc.label}</span></td>
                                                    <td>{new Date(app.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default UserDashboard;
