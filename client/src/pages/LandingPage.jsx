import React from 'react';
import { Mic, Globe, Trophy, Users, ArrowRight, Play } from 'lucide-react';
import Navbar from '../components/Navbar';

const LandingPage = () => {
    return (
        <div style={{ paddingTop: '100px', paddingBottom: '50px' }}>
            <Navbar />

            {/* Hero Section */}
            <section className="container" style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative'
            }}>
                <div className="grid-cols-2" style={{ alignItems: 'center' }}>
                    <div className="fade-in delay-100">
                        <div style={{
                            display: 'inline-block',
                            padding: '0.5rem 1rem',
                            background: 'rgba(99, 102, 241, 0.1)',
                            borderRadius: '50px',
                            border: '1px solid rgba(99, 102, 241, 0.3)',
                            marginBottom: '1.5rem',
                            color: '#818cf8',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                        }}>
                            ✨ Empowering 1 Million Lives
                        </div>

                        <h1 style={{
                            fontSize: '4.5rem',
                            lineHeight: '1.1',
                            marginBottom: '1.5rem',
                            fontWeight: '800'
                        }}>
                            Literacy for <br />
                            <span className="text-gradient">Everyone, Everywhere.</span>
                        </h1>

                        <p style={{
                            fontSize: '1.2rem',
                            color: 'var(--color-text-muted)',
                            marginBottom: '2.5rem',
                            maxWidth: '550px'
                        }}>
                            A multilingual, AI-powered platform designed to make education accessible to all.
                            Learn at your own pace with voice-guided lessons and gamified challenges.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                                Start Your Journey <ArrowRight size={20} />
                            </button>
                            <button className="btn btn-ghost" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                                <Play size={20} fill="currentColor" /> Watch Demo
                            </button>
                        </div>
                    </div>

                    <div className="fade-in delay-200" style={{ position: 'relative' }}>
                        {/* Abstract 3D-like Composition */}
                        <div className="glass-panel animate-float" style={{
                            height: '500px',
                            width: '100%',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '-50%',
                                left: '-50%',
                                width: '200%',
                                height: '200%',
                                background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent 70%)'
                            }} />

                            <div style={{
                                position: 'absolute',
                                top: '20%',
                                right: '10%',
                                background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                                width: '100px',
                                height: '100px',
                                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                                filter: 'blur(40px)',
                                opacity: 0.6
                            }} />

                            {/* Mock Interface Card */}
                            <div className="glass-panel" style={{
                                width: '80%',
                                padding: '2rem',
                                background: 'rgba(30, 41, 59, 0.6)',
                                transform: 'rotate(-5deg)',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#6366f1' }}></div>
                                    <div style={{ width: '100px', height: '10px', borderRadius: '5px', background: 'rgba(255,255,255,0.1)' }}></div>
                                </div>
                                <div style={{ height: '15px', width: '60%', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                                <div style={{ height: '15px', width: '40%', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginBottom: '2rem' }}></div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ flex: 1, padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', textAlign: 'center' }}>
                                        <MicrophoneIcon />
                                    </div>
                                    <div style={{ flex: 1, padding: '1rem', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '12px', border: '1px solid #6366f1', textAlign: 'center' }}>
                                        <span style={{ fontSize: '1.5rem' }}>A</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container" style={{ marginTop: '5rem' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
                    Why <span className="text-gradient">Empower Illiterate?</span>
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    <FeatureCard
                        icon={<Mic color="#f472b6" size={32} />}
                        title="Speech Recognition"
                        desc="Interactive voice-based learning to assist users who cannot read text comfortably."
                    />
                    <FeatureCard
                        icon={<Globe color="#2dd4bf" size={32} />}
                        title="Multilingual Support"
                        desc="Learn in your local dialect with real-time translation and localized content."
                    />
                    <FeatureCard
                        icon={<Trophy color="#fbbf24" size={32} />}
                        title="Gamified Learning"
                        desc="Earn badges, track progress, and stay motivated with fun, interactive modules."
                    />
                    <FeatureCard
                        icon={<Users color="#818cf8" size={32} />}
                        title="Community Support"
                        desc="Connect with local volunteers and mentors to guide your learning journey."
                    />
                </div>
            </section>
        </div>
    );
};

// Helper Components
const FeatureCard = ({ icon, title, desc }) => (
    <div className="glass-panel" style={{
        padding: '2rem',
        transition: 'transform 0.3s ease',
        cursor: 'pointer'
    }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
        <div style={{
            background: 'rgba(255,255,255,0.05)',
            width: '60px',
            height: '60px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem'
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-muted)' }}>{desc}</p>
    </div>
);

const MicrophoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'rgba(255,255,255,0.5)' }}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
);


export default LandingPage;
