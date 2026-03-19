import { Navigate, Outlet } from 'react-router-dom';
import AccessDenied from './AccessDenied';

const Protected = ({ requiredRole }) => {
    const isLogin = sessionStorage.getItem('AisLogin');
    const role = sessionStorage.getItem('Arole');

    if (!isLogin) return <Navigate to="/login" />;
    if (requiredRole && role !== requiredRole) return <AccessDenied />;

    return <Outlet />;
};

export default Protected;
