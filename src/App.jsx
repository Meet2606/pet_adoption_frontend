import { Routes, Route } from 'react-router-dom';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import PetList from './pages/pets/PetList.jsx';
import PetDetail from './pages/pets/PetDetail.jsx';
import UserDashboard from './pages/user/UserDashboard.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import Protected from './pages/common/Protected.jsx';
import NotFound from './pages/common/NotFound.jsx';

function App() {
    return (
        <Routes>
            <Route path="/" element={<PetList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pet/:id" element={<PetDetail />} />

            <Route element={<Protected requiredRole="user" />}>
                <Route path="/user/dashboard" element={<UserDashboard />} />
            </Route>

            <Route element={<Protected requiredRole="admin" />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;
