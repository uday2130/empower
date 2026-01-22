import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, Languages } from 'lucide-react';
import AuthContext from '../context/AuthContext';
import '../index.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="glass-panel" style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1280px',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
          padding: '8px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <BookOpen size={24} color="white" />
        </div>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          Empower<span className="text-gradient">Illiterate</span>
        </span>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--color-text-main)', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
        <Link to="/about" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontWeight: 500 }}>About</Link>
        <Link to="/modules" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontWeight: 500 }}>Modules</Link>
        <Link to="/badges" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontWeight: 500 }}>Badges</Link>
        <Link to="/community" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontWeight: 500 }}>Community</Link>
      </div>

      {/* Auth Buttons */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {user ? (
          <>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              Welcome, <strong style={{ color: 'var(--color-primary)' }}>{user.name}</strong>
            </span>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to logout?')) {
                  logout();
                  navigate('/');
                }
              }}
              className="btn btn-ghost"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
