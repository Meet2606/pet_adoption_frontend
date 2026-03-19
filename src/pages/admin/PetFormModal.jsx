import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { addPet, editPet } from '../../api/apiHandler';
import { VITE_APP_SUCCESS } from '../../app.config';
import { TOAST_SUCCESS, TOAST_ERROR } from '../../api/commonService';

const validationSchema = Yup.object().shape({
    name:        Yup.string().required('Name is required'),
    species:     Yup.string().required('Species is required'),
    breed:       Yup.string().required('Breed is required'),
    age:         Yup.number().typeError('Age must be a number').required('Age is required').min(0),
    gender:      Yup.string().required('Gender is required'),
    description: Yup.string(),
    image_url:   Yup.string().url('Must be a valid URL').nullable().transform(v => v === '' ? null : v),
    status:      Yup.string().required('Status is required'),
});

const PetFormModal = ({ pet, onClose }) => {
    const isEdit = !!pet;
    const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: yupResolver(validationSchema) });

    useEffect(() => {
        if (pet) reset(pet);
        else reset({ name: '', species: '', breed: '', age: '', gender: '', description: '', image_url: '', status: 'available' });
    }, [pet]);

    const onSubmit = (data) => {
        const action = isEdit ? editPet(pet._id, data) : addPet(data);
        action.then((res) => {
            if (res.code == VITE_APP_SUCCESS) {
                TOAST_SUCCESS(isEdit ? 'Pet updated successfully.' : 'Pet added successfully.');
                onClose(true);
            } else {
                TOAST_ERROR(res.message);
            }
        });
    };

    return (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{isEdit ? 'Edit Pet' : 'Add New Pet'}</h5>
                        <button className="btn-close" onClick={() => onClose(false)} />
                    </div>
                    <div className="modal-body">
                        <form onSubmit={handleSubmit(onSubmit)} id="petForm">
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Name <span className="text-danger">*</span></label>
                                    <input className={`form-control ${errors.name ? 'is-invalid' : ''}`} {...register('name')} placeholder="e.g. Buddy" />
                                    <div className="invalid-feedback">{errors.name?.message}</div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Species <span className="text-danger">*</span></label>
                                    <select className={`form-select ${errors.species ? 'is-invalid' : ''}`} {...register('species')}>
                                        <option value="">Select species</option>
                                        <option>Dog</option>
                                        <option>Cat</option>
                                        <option>Bird</option>
                                        <option>Rabbit</option>
                                        <option>Other</option>
                                    </select>
                                    <div className="invalid-feedback">{errors.species?.message}</div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Breed <span className="text-danger">*</span></label>
                                    <input className={`form-control ${errors.breed ? 'is-invalid' : ''}`} {...register('breed')} placeholder="e.g. Labrador" />
                                    <div className="invalid-feedback">{errors.breed?.message}</div>
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Age (years) <span className="text-danger">*</span></label>
                                    <input type="number" className={`form-control ${errors.age ? 'is-invalid' : ''}`} {...register('age')} placeholder="e.g. 2" />
                                    <div className="invalid-feedback">{errors.age?.message}</div>
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Gender <span className="text-danger">*</span></label>
                                    <select className={`form-select ${errors.gender ? 'is-invalid' : ''}`} {...register('gender')}>
                                        <option value="">Select</option>
                                        <option>Male</option>
                                        <option>Female</option>
                                    </select>
                                    <div className="invalid-feedback">{errors.gender?.message}</div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Status <span className="text-danger">*</span></label>
                                    <select className={`form-select ${errors.status ? 'is-invalid' : ''}`} {...register('status')}>
                                        <option value="available">Available</option>
                                        <option value="pending">Pending</option>
                                        <option value="adopted">Adopted</option>
                                    </select>
                                    <div className="invalid-feedback">{errors.status?.message}</div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Image URL</label>
                                    <input className={`form-control ${errors.image_url ? 'is-invalid' : ''}`} {...register('image_url')} placeholder="https://example.com/image.jpg" />
                                    <div className="invalid-feedback">{errors.image_url?.message}</div>
                                </div>
                                <div className="col-12">
                                    <label className="form-label">Description</label>
                                    <textarea className="form-control" rows={3} {...register('description')} placeholder="Brief description about the pet..." />
                                </div>
                            </div>
                        </form>
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-outline-secondary" onClick={() => onClose(false)}>Cancel</button>
                        <button className="btn btn-dark" type="submit" form="petForm">
                            {isEdit ? 'Update Pet' : 'Add Pet'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PetFormModal;
