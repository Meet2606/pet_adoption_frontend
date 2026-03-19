import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPetList } from '../../api/apiHandler';
import { VITE_APP_SUCCESS } from '../../app.config';
import Navbar from '../../components/Navbar';

const PetList = () => {
    const [pets, setPets] = useState([]);
    const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
    const [filters, setFilters] = useState({ search: '', species: '', breed: '', age: '' });
    const [loading, setLoading] = useState(false);

    const fetchPets = (page = 1) => {
        setLoading(true);
        const params = { page, limit: 9, ...filters };
        Object.keys(params).forEach(k => !params[k] && delete params[k]);
        getPetList(params).then((res) => {
            if (res.code == VITE_APP_SUCCESS) {
                setPets(res.data.pets);
                setPagination({ page: res.data.pagination.page, totalPages: res.data.pagination.totalPages });
            }
        }).finally(() => setLoading(false));
    };

    useEffect(() => { fetchPets(1); }, []);

    const handleSearch = (e) => { e.preventDefault(); fetchPets(1); };

    const handleReset = () => {
        const empty = { search: '', species: '', breed: '', age: '' };
        setFilters(empty);
        setTimeout(() => fetchPets(1), 50);
    };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container">
                    <div className="page-header">
                        <h4 className="page-title">Available Pets for Adoption</h4>
                    </div>

                    {/* Filter Bar */}
                    <div className="filter-bar">
                        <form onSubmit={handleSearch}>
                            <div className="row g-2 align-items-end">
                                <div className="col-md-3">
                                    <label className="form-label">Search</label>
                                    <input
                                        className="form-control"
                                        placeholder="Name or breed..."
                                        value={filters.search}
                                        onChange={e => setFilters({ ...filters, search: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-2">
                                    <label className="form-label">Species</label>
                                    <select className="form-select" value={filters.species} onChange={e => setFilters({ ...filters, species: e.target.value })}>
                                        <option value="">All Species</option>
                                        <option>Dog</option>
                                        <option>Cat</option>
                                        <option>Bird</option>
                                        <option>Rabbit</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="col-md-2">
                                    <label className="form-label">Breed</label>
                                    <input
                                        className="form-control"
                                        placeholder="e.g. Labrador"
                                        value={filters.breed}
                                        onChange={e => setFilters({ ...filters, breed: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-2">
                                    <label className="form-label">Age (years)</label>
                                    <input
                                        className="form-control"
                                        type="number"
                                        placeholder="e.g. 2"
                                        value={filters.age}
                                        onChange={e => setFilters({ ...filters, age: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-1">
                                    <button className="btn btn-dark w-100" type="submit">Search</button>
                                </div>
                                <div className="col-md-1">
                                    <button className="btn btn-outline-secondary w-100" type="button" onClick={handleReset}>Reset</button>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Pet Cards */}
                    {loading ? (
                        <div className="spinner-center"><div className="spinner-border text-secondary" /></div>
                    ) : pets.length === 0 ? (
                        <div className="empty-state">
                            <div style={{ fontSize: '2.5rem' }}>🐾</div>
                            <p>No pets found. Try adjusting your filters.</p>
                        </div>
                    ) : (
                        <div className="row g-3">
                            {pets.map(pet => (
                                <div className="col-sm-6 col-md-4" key={pet._id}>
                                    <div className="card pet-card h-100">
                                        <img
                                            src={pet.image_url || 'https://placehold.co/400x220?text=No+Image'}
                                            className="card-img-top"
                                            alt={pet.name}
                                            style={{ height: '210px', objectFit: 'cover' }}
                                        />
                                        <div className="card-body d-flex flex-column">
                                            <h5 className="card-title">{pet.name}</h5>
                                            <p className="pet-meta mb-1">{pet.species} &bull; {pet.breed}</p>
                                            <p className="pet-meta mb-2">Age: {pet.age} yr{pet.age > 1 ? 's' : ''} &bull; {pet.gender}</p>
                                            <div className="mt-auto pt-2 d-flex align-items-center justify-content-between">
                                                <span className="badge bg-success">Available</span>
                                                <Link to={`/pet/${pet._id}`} className="btn btn-outline-dark btn-sm">View Details</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {pagination.totalPages > 1 && (
                        <nav className="mt-4 d-flex justify-content-center">
                            <ul className="pagination">
                                <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => fetchPets(pagination.page - 1)}>← Prev</button>
                                </li>
                                {[...Array(pagination.totalPages)].map((_, i) => (
                                    <li key={i} className={`page-item ${pagination.page === i + 1 ? 'active' : ''}`}>
                                        <button className="page-link" onClick={() => fetchPets(i + 1)}>{i + 1}</button>
                                    </li>
                                ))}
                                <li className={`page-item ${pagination.page === pagination.totalPages ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => fetchPets(pagination.page + 1)}>Next →</button>
                                </li>
                            </ul>
                        </nav>
                    )}
                </div>
            </div>
        </>
    );
};

export default PetList;
