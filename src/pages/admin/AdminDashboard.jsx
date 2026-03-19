import { useState, useEffect } from 'react';
import { getAdminPetList, deletePet, getAllApplications, updateApplicationStatus } from '../../api/apiHandler';
import { VITE_APP_SUCCESS } from '../../app.config';
import { SWEET_CONFIRM, TOAST_SUCCESS, TOAST_ERROR } from '../../api/commonService';
import Navbar from '../../components/Navbar';
import PetFormModal from './PetFormModal';

const statusConfig = {
    pending:   { cls: 'bg-warning text-dark', label: 'Pending' },
    approved:  { cls: 'bg-success',           label: 'Approved' },
    rejected:  { cls: 'bg-danger',            label: 'Rejected' },
    available: { cls: 'bg-success',           label: 'Available' },
    adopted:   { cls: 'bg-secondary',         label: 'Adopted' },
};

const StatusBadge = ({ status }) => {
    const sc = statusConfig[status] || { cls: 'bg-secondary', label: status };
    return <span className={`badge ${sc.cls}`}>{sc.label}</span>;
};

const AdminDashboard = () => {
    const [tab, setTab] = useState('pets');
    const [pets, setPets] = useState([]);
    const [petPagination, setPetPagination] = useState({ page: 1, totalPages: 1 });
    const [applications, setApplications] = useState([]);
    const [appPagination, setAppPagination] = useState({ page: 1, totalPages: 1 });
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editPet, setEditPet] = useState(null);
    const [petSearch, setPetSearch] = useState('');
    const [appStatusFilter, setAppStatusFilter] = useState('');

    const fetchPets = (page = 1) => {
        setLoading(true);
        const params = { page, limit: 10 };
        if (petSearch) params.search = petSearch;
        getAdminPetList(params).then((res) => {
            if (res.code == VITE_APP_SUCCESS) {
                setPets(res.data.pets);
                setPetPagination({ page: res.data.pagination.page, totalPages: res.data.pagination.totalPages });
            }
        }).finally(() => setLoading(false));
    };

    const fetchApplications = (page = 1) => {
        setLoading(true);
        const params = { page, limit: 10 };
        if (appStatusFilter) params.status = appStatusFilter;
        getAllApplications(params).then((res) => {
            if (res.code == VITE_APP_SUCCESS) {
                setApplications(res.data.applications);
                setAppPagination({ page: res.data.pagination.page, totalPages: res.data.pagination.totalPages });
            }
        }).finally(() => setLoading(false));
    };

    useEffect(() => { if (tab === 'pets') fetchPets(1); }, [tab, petSearch]);
    useEffect(() => { if (tab === 'applications') fetchApplications(1); }, [tab, appStatusFilter]);

    const handleDeletePet = async (id) => {
        const result = await SWEET_CONFIRM('Delete this pet?', 'This action cannot be undone.');
        if (result.isConfirmed) {
            deletePet(id).then((res) => {
                if (res.code == VITE_APP_SUCCESS) { TOAST_SUCCESS('Pet deleted successfully.'); fetchPets(petPagination.page); }
                else TOAST_ERROR(res.message);
            });
        }
    };

    const handleUpdateStatus = (id, status) => {
        updateApplicationStatus(id, { status }).then((res) => {
            if (res.code == VITE_APP_SUCCESS) {
                TOAST_SUCCESS(`Application ${status} successfully.`);
                fetchApplications(appPagination.page);
            } else TOAST_ERROR(res.message);
        });
    };

    const handleModalClose = (refresh) => {
        setShowModal(false);
        setEditPet(null);
        if (refresh) fetchPets(petPagination.page);
    };

    const Pagination = ({ current, total, onPageChange }) => {
        if (total <= 1) return null;
        return (
            <nav className="d-flex justify-content-center mt-3">
                <ul className="pagination">
                    {[...Array(total)].map((_, i) => (
                        <li key={i} className={`page-item ${current === i + 1 ? 'active' : ''}`}>
                            <button className="page-link" onClick={() => onPageChange(i + 1)}>{i + 1}</button>
                        </li>
                    ))}
                </ul>
            </nav>
        );
    };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container-fluid px-4">
                    <div className="page-header">
                        <h4 className="page-title">Admin Dashboard</h4>
                    </div>

                    {/* Tabs */}
                    <ul className="nav nav-tabs mb-4">
                        <li className="nav-item">
                            <button className={`nav-link ${tab === 'pets' ? 'active' : ''}`} onClick={() => setTab('pets')}>
                                🐾 Manage Pets
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className={`nav-link ${tab === 'applications' ? 'active' : ''}`} onClick={() => setTab('applications')}>
                                📋 Adoption Applications
                            </button>
                        </li>
                    </ul>

                    {/* ── Pets Tab ── */}
                    {tab === 'pets' && (
                        <>
                            <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                                <input
                                    className="form-control"
                                    style={{ maxWidth: 280 }}
                                    placeholder="Search by name or breed..."
                                    value={petSearch}
                                    onChange={e => setPetSearch(e.target.value)}
                                />
                                <button className="btn btn-dark btn-sm" onClick={() => { setEditPet(null); setShowModal(true); }}>
                                    + Add Pet
                                </button>
                            </div>

                            {loading ? (
                                <div className="spinner-center"><div className="spinner-border text-secondary" /></div>
                            ) : (
                                <div className="table-wrapper">
                                    <div className="table-responsive">
                                        <table className="table table-hover mb-0">
                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Image</th>
                                                    <th>Name</th>
                                                    <th>Species</th>
                                                    <th>Breed</th>
                                                    <th>Age</th>
                                                    <th>Gender</th>
                                                    <th>Status</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {pets.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={9} className="text-center text-muted py-4">No pets found.</td>
                                                    </tr>
                                                ) : pets.map((pet, i) => (
                                                    <tr key={pet._id}>
                                                        <td>{(petPagination.page - 1) * 10 + i + 1}</td>
                                                        <td>
                                                            <img
                                                                src={pet.image_url || 'https://placehold.co/44x44?text=🐾'}
                                                                alt={pet.name}
                                                                className="pet-thumb"
                                                            />
                                                        </td>
                                                        <td style={{ fontWeight: 600 }}>{pet.name}</td>
                                                        <td>{pet.species}</td>
                                                        <td>{pet.breed}</td>
                                                        <td>{pet.age} yr{pet.age > 1 ? 's' : ''}</td>
                                                        <td>{pet.gender}</td>
                                                        <td><StatusBadge status={pet.status} /></td>
                                                        <td>
                                                            <div className="d-flex gap-1">
                                                                <button
                                                                    className="btn btn-sm btn-outline-primary"
                                                                    onClick={() => { setEditPet(pet); setShowModal(true); }}
                                                                >
                                                                    Edit
                                                                </button>
                                                                <button
                                                                    className="btn btn-sm btn-outline-danger"
                                                                    onClick={() => handleDeletePet(pet._id)}
                                                                >
                                                                    Delete
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                            <Pagination current={petPagination.page} total={petPagination.totalPages} onPageChange={fetchPets} />
                        </>
                    )}

                    {/* ── Applications Tab ── */}
                    {tab === 'applications' && (
                        <>
                            <div className="mb-3">
                                <select
                                    className="form-select"
                                    style={{ maxWidth: 200 }}
                                    value={appStatusFilter}
                                    onChange={e => setAppStatusFilter(e.target.value)}
                                >
                                    <option value="">All Statuses</option>
                                    <option value="pending">Pending</option>
                                    <option value="approved">Approved</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>

                            {loading ? (
                                <div className="spinner-center"><div className="spinner-border text-secondary" /></div>
                            ) : (
                                <div className="table-wrapper">
                                    <div className="table-responsive">
                                        <table className="table table-hover mb-0">
                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Pet</th>
                                                    <th>Applicant</th>
                                                    <th>Email</th>
                                                    <th>Message</th>
                                                    <th>Status</th>
                                                    <th>Date</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {applications.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={8} className="text-center text-muted py-4">No applications found.</td>
                                                    </tr>
                                                ) : applications.map((app, i) => (
                                                    <tr key={app._id}>
                                                        <td>{(appPagination.page - 1) * 10 + i + 1}</td>
                                                        <td>
                                                            <div className="d-flex align-items-center gap-2">
                                                                <img
                                                                    src={app.pet_id?.image_url || 'https://placehold.co/44x44?text=🐾'}
                                                                    alt={app.pet_id?.name}
                                                                    className="pet-thumb"
                                                                />
                                                                <span style={{ fontWeight: 600 }}>{app.pet_id?.name}</span>
                                                            </div>
                                                        </td>
                                                        <td>{app.user_id?.name}</td>
                                                        <td style={{ color: '#718096' }}>{app.user_id?.email}</td>
                                                        <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                            {app.message || <span className="text-muted">—</span>}
                                                        </td>
                                                        <td><StatusBadge status={app.status} /></td>
                                                        <td>{new Date(app.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                                                        <td>
                                                            {app.status === 'pending' ? (
                                                                <div className="d-flex gap-1">
                                                                    <button className="btn btn-sm btn-success" onClick={() => handleUpdateStatus(app._id, 'approved')}>Approve</button>
                                                                    <button className="btn btn-sm btn-danger" onClick={() => handleUpdateStatus(app._id, 'rejected')}>Reject</button>
                                                                </div>
                                                            ) : (
                                                                <span className="text-muted" style={{ fontSize: '0.8rem' }}>No action</span>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                            <Pagination current={appPagination.page} total={appPagination.totalPages} onPageChange={fetchApplications} />
                        </>
                    )}
                </div>
            </div>

            {showModal && <PetFormModal pet={editPet} onClose={handleModalClose} />}
        </>
    );
};

export default AdminDashboard;
