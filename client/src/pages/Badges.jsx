import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Award, Star, Trophy, Zap, Target } from 'lucide-react';

const Badges = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user && !localStorage.getItem('userInfo')) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    const badgeInfo = {
        'Perfect Score': {
            icon: <Trophy size={40} color="#fbbf24" />,
            description: 'Achieved 100% on a quiz module',
            color: '#fbbf24'
        },
        'Quiz Master': {
            icon: <Award size={40} color="#a855f7" />,
            description: 'Scored 90% or higher on a quiz',
            color: '#a855f7'
        },
        'Fast Learner': {
            icon: <Zap size={40} color="#3b82f6" />,
            description: 'Scored 80% or higher on a quiz',
            color: '#3b82f6'
        },
        'First Steps': {
            icon: <Star size={40} color="#22c55e" />,
            description: 'Completed your first module',
            color: '#22c55e'
        },
        'Module Champion': {
            icon: <Target size={40} color="#ef4444" />,
            description: 'Completed 5 or more modules',
            color: '#ef4444'
        }
    };

    const allBadges = Object.keys(badgeInfo);
    const earnedBadges = user.badges || [];

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '50px', minHeight: '100vh' }}>
            <Navbar />

            <div className="container">
                <div className="glass-panel fade-in" style={{ padding: '3rem', textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{
                        background: 'rgba(251, 191, 36, 0.2)',
                        width: '80px', height: '80px',
                        borderRadius: '50%',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        marginBottom: '1.5rem'
                    }}>
                        <Award size={40} color="#fbbf24" />
                    </div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Your Badges</h1>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        Earn badges by completing modules and scoring well on quizzes. Keep learning to unlock them all!
                    </p>
                    <div style={{
                        marginTop: '2rem',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        color: 'var(--color-primary)'
                    }}>
                        {earnedBadges.length} / {allBadges.length} Badges Earned
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {allBadges.map((badgeName) => {
                        const earned = earnedBadges.includes(badgeName);
                        const badge = badgeInfo[badgeName];

                        return (
                            <div
                                key={badgeName}
                                className="glass-panel"
                                style={{
                                    padding: '2rem',
                                    textAlign: 'center',
                                    opacity: earned ? 1 : 0.4,
                                    transition: 'all 0.3s ease',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {earned && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '10px',
                                        right: '10px',
                                        background: 'rgba(34, 197, 94, 0.2)',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '12px',
                                        fontSize: '0.8rem',
                                        color: '#22c55e',
                                        fontWeight: 'bold'
                                    }}>
                                        ✓ EARNED
                                    </div>
                                )}

                                <div style={{
                                    background: earned ? `rgba(${hexToRgb(badge.color)}, 0.2)` : 'rgba(255,255,255,0.05)',
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    border: earned ? `2px solid ${badge.color}` : '2px solid rgba(255,255,255,0.1)'
                                }}>
                                    {badge.icon}
                                </div>

                                <h3 style={{
                                    fontSize: '1.5rem',
                                    marginBottom: '0.5rem',
                                    color: earned ? badge.color : 'var(--color-text-muted)'
                                }}>
                                    {badgeName}
                                </h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                                    {badge.description}
                                </p>

                                {!earned && (
                                    <div style={{
                                        marginTop: '1rem',
                                        padding: '0.5rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '8px',
                                        fontSize: '0.8rem',
                                        color: 'var(--color-text-muted)'
                                    }}>
                                        🔒 Locked
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

// Helper function to convert hex to rgb
const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '255, 255, 255';
};

export default Badges;
