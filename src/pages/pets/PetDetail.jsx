import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPetDetail, applyAdoption } from '../../api/apiHandler';
import { VITE_APP_SUCCESS } from '../../app.config';
import { TOAST_SUCCESS, TOAST_ERROR } from '../../api/commonService';
import Navbar from '../../components/Navbar';

const statusConfig = {
    available: { cls: 'bg-success', label: 'Available' },
    pending:   { cls: 'bg-warning text-dark', label: 'Pending' },
    adopted:   { cls: 'bg-secondary', label: 'Adopted' },
};

const PetDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [pet, setPet] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const isLogin = sessionStorage.getItem('AisLogin');
    const role = sessionStorage.getItem('Arole');

    useEffect(() => {
        getPetDetail(id).then((res) => {
            if (res.code == VITE_APP_SUCCESS) setPet(res.data);
        });
    }, [id]);

    const handleApply = () => {
        if (!isLogin) return navigate('/login');
        setLoading(true);
        applyAdoption({ pet_id: id, message }).then((res) => {
            if (res.code == VITE_APP_SUCCESS) {
                TOAST_SUCCESS('Application submitted successfully!');
                navigate('/user/dashboard');
            } else {
                TOAST_ERROR(res.message);
            }
        }).finally(() => setLoading(false));
    };

    if (!pet) return (
        <>
            <Navbar />
            <div className="spinner-center"><div className="spinner-border text-secondary" /></div>
        </>
    );

    const sc = statusConfig[pet.status] || { cls: 'bg-secondary', label: pet.status };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container">
                    <button className="btn btn-outline-secondary btn-sm mb-4" onClick={() => navigate(-1)}>
                        ← Back to Listings
                    </button>

                    <div className="row g-4">
                        {/* Image */}
                        <div className="col-md-5">
                            <img
                                src={pet.image_url || 'https://placehold.co/520x400?text=No+Image'}
                                alt={pet.name}
                                className="img-fluid rounded"
                                style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                            />
                        </div>

                        {/* Details */}
                        <div className="col-md-7">
                            <div className="d-flex align-items-center gap-2 mb-1">
                                <h2 style={{ margin: 0 }}>{pet.name}</h2>
                                <span className={`badge ${sc.cls}`}>{sc.label}</span>
                            </div>
                            <p className="text-muted mb-3">{pet.species} &bull; {pet.breed}</p>

                            <div className="row g-2 mb-3">
                                {[
                                    { label: 'Age', value: `${pet.age} yr${pet.age > 1 ? 's' : ''}` },
                                    { label: 'Gender', value: pet.gender },
                                    { label: 'Species', value: pet.species },
                                    { label: 'Breed', value: pet.breed },
                                ].map(item => (
                                    <div className="col-6 col-md-3" key={item.label}>
                                        <div style={{ background: '#f7fafc', borderRadius: 10, padding: '0.6rem 0.85rem' }}>
                                            <div style={{ fontSize: '0.75rem', color: '#718096', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{item.label}</div>
                                            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1a202c', marginTop: 2 }}>{item.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {pet.description && (
                                <p style={{ color: '#4a5568', lineHeight: 1.7, marginBottom: '1.25rem' }}>{pet.description}</p>
                            )}

                            {pet.status === 'available' && role !== 'admin' && (
                                <div>
                                    <label className="form-label">Why do you want to adopt {pet.name}? <span className="text-muted">(optional)</span></label>
                                    <textarea
                                        className="form-control mb-3"
                                        rows={3}
                                        placeholder="Tell us a little about yourself and your home..."
                                        value={message}
                                        onChange={e => setMessage(e.target.value)}
                                    />
                                    <button className="btn btn-dark" onClick={handleApply} disabled={loading}>
                                        {loading ? 'Submitting...' : '🐾 Apply to Adopt'}
                                    </button>
                                    {!isLogin && (
                                        <p className="text-muted mt-2" style={{ fontSize: '0.825rem' }}>
                                            You need to <Link to="/login">login</Link> to apply.
                                        </p>
                                    )}
                                </div>
                            )}

                            {pet.status !== 'available' && (
                                <div className="alert alert-warning mt-2" style={{ fontSize: '0.875rem' }}>
                                    This pet is currently not available for adoption.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PetDetail;
