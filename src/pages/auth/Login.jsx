import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { login } from '../../api/apiHandler';
import { loginStoreData } from '../common/RedirectPathMange';
import { TOAST_ERROR } from '../../api/commonService';
import { VITE_APP_SUCCESS } from '../../app.config';
import Navbar from '../../components/Navbar';

const Login = () => {
    const validationSchema = Yup.object().shape({
        email: Yup.string().required('Email is required').email('Email is invalid'),
        password: Yup.string().required('Password is required'),
    });

    const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(validationSchema) });

    const onSubmit = (data) => {
        login(data).then((res) => {
            if (res.code == VITE_APP_SUCCESS) {
                loginStoreData(res.data);
            } else {
                TOAST_ERROR(res.message);
            }
        }).catch(() => TOAST_ERROR('Login failed. Please try again.'));
    };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-5 col-lg-4">
                            <div className="card auth-card">
                                <div className="card-body">
                                    <h4 className="auth-title">Welcome Back 🐾</h4>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="mb-3">
                                            <label className="form-label">Email Address</label>
                                            <input
                                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                                {...register('email')}
                                                type="email"
                                                placeholder="you@example.com"
                                            />
                                            <div className="invalid-feedback">{errors.email?.message}</div>
                                        </div>
                                        <div className="mb-4">
                                            <label className="form-label">Password</label>
                                            <input
                                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                                {...register('password')}
                                                type="password"
                                                placeholder="Enter your password"
                                            />
                                            <div className="invalid-feedback">{errors.password?.message}</div>
                                        </div>
                                        <button className="btn btn-dark w-100" type="submit">Login</button>
                                    </form>
                                    <p className="auth-footer">
                                        Don't have an account? <Link to="/register">Register</Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;
