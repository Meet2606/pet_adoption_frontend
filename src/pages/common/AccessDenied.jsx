import { useNavigate } from 'react-router-dom';
import { getRole } from './RedirectPathMange';

const AccessDenied = () => {
    const navigate = useNavigate();
    const role = getRole();

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #f4f6f9 0%, #e8f0fe 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
        }}>
            <div style={{ textAlign: 'center', maxWidth: 480 }}>

                {/* Illustration */}
                <div style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}>
                    <div style={{
                        width: 140,
                        height: 140,
                        borderRadius: '50%',
                        background: '#fff',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '4.5rem',
                        margin: '0 auto',
                    }}>
                        🐶
                    </div>
                    <div style={{
                        position: 'absolute',
                        bottom: 4,
                        right: -4,
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: '#fee2e2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.4rem',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    }}>
                        🚫
                    </div>
                </div>

                {/* Text */}
                <h2 style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 800,
                    fontSize: '1.75rem',
                    color: '#1a202c',
                    marginBottom: '0.6rem',
                }}>
                    Oops! This area is off-limits.
                </h2>

                <p style={{
                    color: '#718096',
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    marginBottom: '0.5rem',
                }}>
                    Looks like this pup wandered into a restricted zone. 🐾
                </p>
                <p style={{
                    color: '#a0aec0',
                    fontSize: '0.875rem',
                    marginBottom: '2rem',
                }}>
                    You don't have permission to access this page.
                </p>

                {/* Paw divider */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    marginBottom: '2rem',
                    color: '#cbd5e0',
                    fontSize: '1rem',
                }}>
                    <span>🐾</span><span>🐾</span><span>🐾</span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                        className="btn btn-dark"
                        style={{ minWidth: 160 }}
                        onClick={() => navigate(role === 'admin' ? '/admin/dashboard' : role === 'user' ? '/user/dashboard' : '/')}
                    >
                        Go to My Dashboard
                    </button>
                    <button
                        className="btn btn-outline-secondary"
                        style={{ minWidth: 140 }}
                        onClick={() => navigate('/')}
                    >
                        Browse Pets
                    </button>
                </div>

            </div>
        </div>
    );
};

export default AccessDenied;
