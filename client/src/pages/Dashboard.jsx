import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { BookOpen, Calculator, Volume2, Mic, PlayCircle, Trash2 } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Redirect if not logged in (handled in App usually, but good for safety)
        if (!user && !localStorage.getItem('userInfo')) {
            navigate('/login');
        }
    }, [user, navigate]);

    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchModules = async () => {
            if (!user) return;
            try {
                setError(null);
                // Pass user's language preference if available, otherwise default to 'English' will happen on backend
                const language = user.nativeLanguage || 'English';
                const response = await fetch(`http://localhost:5000/api/modules?language=${language}`);

                if (!response.ok) {
                    throw new Error('Failed to fetch modules');
                }

                const data = await response.json();
                setModules(data);

                if (data.length === 0) {
                    setError('No modules available. Please check back later or contact an administrator.');
                }
            } catch (error) {
                console.error('Error fetching modules:', error);
                setError('Unable to load modules. Please check your connection and try again.');
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchModules();
    }, [user]);

    // Calculate progress percentage for a module
    const getModuleProgress = (moduleId) => {
        if (!user || !user.progress) return 0;

        const moduleProgress = user.progress.find(p => p.moduleId === moduleId);
        if (!moduleProgress) return 0;

        // Find the module to get total lessons
        const module = modules.find(m => m._id === moduleId);
        if (!module || !module.lessons) return 0;

        const totalLessons = module.lessons.length;
        const completedLessons = moduleProgress.completedLessons?.length || 0;

        if (moduleProgress.isCompleted) return 100;

        return Math.round((completedLessons / totalLessons) * 100);
    };

    const speak = (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        }
    };

    useEffect(() => {
        if (user && modules.length > 0) {
            const completedCount = modules.filter(m => getModuleProgress(m._id) === 100).length;
            setTimeout(() => {
                speak(`Welcome back, ${user.name}. You have completed ${completedCount} out of ${modules.length} modules.`);
            }, 1000);
        }
    }, [user, modules]);

    if (!user) return null;

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '50px', minHeight: '100vh' }}>
            <Navbar />

            <div className="container">
                {/* Welcome Section */}
                <div className="glass-panel fade-in" style={{ padding: '2rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                            Hello, <span className="text-gradient">{user.name}</span>!
                        </h1>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem' }}>
                            You are making great progress. Keep it up!
                        </p>
                    </div>
                    <button
                        onClick={() => speak(`Welcome back ${user.name}. Select a module to begin.`)}
                        className="btn btn-ghost"
                        style={{ borderRadius: '50%', width: '50px', height: '50px', padding: 0, justifyContent: 'center' }}
                    >
                        <Volume2 size={24} />
                    </button>
                </div>

                {/* Modules Grid */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <BookOpen color="var(--color-primary)" /> Your Learning Modules
                    </h2>
                    {(user.role === 'admin' || user.role === 'volunteer') && (
                        <button
                            onClick={() => navigate('/modules/create')}
                            className="btn btn-primary"
                        >
                            <PlayCircle size={20} /> Create Module
                        </button>
                    )}
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(251, 191, 36, 0.2)',
                        border: '1px solid rgba(251, 191, 36, 0.3)',
                        color: '#fbbf24',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        marginBottom: '2rem',
                        textAlign: 'center'
                    }}>
                        {error}
                    </div>
                )}

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>Loading modules...</div>
                ) : modules.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                            No modules available yet.
                        </p>
                        {(user.role === 'admin' || user.role === 'volunteer') && (
                            <p style={{ color: 'var(--color-text-muted)' }}>
                                Click "Create Module" above to add your first module!
                            </p>
                        )}
                    </div>
                ) : (
                    <div className="grid-cols-2">
                        {modules.map((module) => (
                            <div key={module._id} className="glass-panel" style={{ padding: '2rem', transition: 'transform 0.3s ease', position: 'relative' }}>
                                {/* Delete button for admins */}
                                {user.role === 'admin' && (
                                    <button
                                        onClick={async () => {
                                            if (window.confirm(`Are you sure you want to delete "${module.title}"? This action cannot be undone.`)) {
                                                try {
                                                    const response = await fetch(`http://localhost:5000/api/modules/${module._id}`, {
                                                        method: 'DELETE',
                                                        headers: {
                                                            'Authorization': `Bearer ${user.token}`
                                                        }
                                                    });

                                                    if (response.ok) {
                                                        // Remove from UI
                                                        setModules(modules.filter(m => m._id !== module._id));
                                                        speak('Module deleted successfully');
                                                    } else {
                                                        alert('Failed to delete module');
                                                    }
                                                } catch (error) {
                                                    console.error('Error deleting module:', error);
                                                    alert('Error deleting module');
                                                }
                                            }
                                        }}
                                        style={{
                                            position: 'absolute',
                                            top: '1rem',
                                            right: '1rem',
                                            background: 'rgba(239, 68, 68, 0.2)',
                                            border: '1px solid rgba(239, 68, 68, 0.3)',
                                            borderRadius: '8px',
                                            padding: '0.5rem',
                                            cursor: 'pointer',
                                            color: '#ef4444',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.3)';
                                            e.currentTarget.style.transform = 'scale(1.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                                            e.currentTarget.style.transform = 'scale(1)';
                                        }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                )}

                                <div style={{
                                    background: 'rgba(99, 102, 241, 0.2)',
                                    width: '60px', height: '60px',
                                    borderRadius: '16px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: '1.5rem'
                                }}>
                                    <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#818cf8' }}>
                                        {module.title.charAt(0)}
                                    </span>
                                </div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{module.title}</h3>
                                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                                    {module.description}
                                </p>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Progress</span>
                                        <span>{getModuleProgress(module._id)}%</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                                        <div style={{
                                            width: `${getModuleProgress(module._id)}%`,
                                            height: '100%',
                                            background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
                                            borderRadius: '4px',
                                            transition: 'width 0.5s ease'
                                        }}></div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => navigate(`/modules/${module._id}`)}
                                    className="btn btn-primary"
                                    style={{
                                        width: '100%',
                                        justifyContent: 'center',
                                        background: getModuleProgress(module._id) === 100
                                            ? 'rgba(34, 197, 94, 0.2)'
                                            : undefined,
                                        border: getModuleProgress(module._id) === 100
                                            ? '1px solid rgba(34, 197, 94, 0.3)'
                                            : undefined
                                    }}
                                >
                                    {getModuleProgress(module._id) === 100
                                        ? '✓ Completed'
                                        : getModuleProgress(module._id) > 0
                                            ? 'Continue Module'
                                            : 'Start Module'
                                    } <PlayCircle size={20} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Quick Actions */}
                <h2 style={{ margin: '3rem 0 2rem', fontSize: '1.5rem' }}>Quick Practice</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button className="glass-panel" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', color: 'white' }}>
                        <Mic size={24} color="#2dd4bf" />
                        <span>Practice Speaking</span>
                    </button>
                    <button className="glass-panel" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', color: 'white' }}>
                        <Volume2 size={24} color="#fbbf24" />
                        <span>Listening Test</span>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
