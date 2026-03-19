import { Link } from "react-router-dom";
import { logOutRedirectCall, getRole, getName } from "../pages/common/RedirectPathMange";

const Navbar = () => {
    const isLogin = sessionStorage.getItem("AisLogin");
    const role = getRole();
    const name = getName();

    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid px-3 px-md-4">
                <Link className="navbar-brand" to="/">🐾 Pet Adoption</Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navMenu">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Browse Pets</Link>
                        </li>
                    </ul>

                    <ul className="navbar-nav ms-auto align-items-center" style={{ gap: '6px' }}>
                        {!isLogin ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">Register</Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link
                                        className="nav-user-name"
                                        to={role === 'admin' ? '/admin/dashboard' : '/user/dashboard'}
                                    >
                                        <span>👤</span>
                                        <span>{name}</span>
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <button className="btn-logout" onClick={logOutRedirectCall}>
                                        Logout
                                    </button>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
