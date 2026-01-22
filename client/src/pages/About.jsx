import React from 'react';
import Navbar from '../components/Navbar';
import { Target, Heart, Globe, Users } from 'lucide-react';

const About = () => {
    return (
        <div style={{ paddingTop: '100px', paddingBottom: '50px', minHeight: '100vh' }}>
            <Navbar />
            <div className="container">
                {/* Hero */}
                <div className="glass-panel fade-in" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: '800' }}>
                        Our <span className="text-gradient">Mission</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '700px', margin: '0 auto', lineHeight: '1.8' }}>
                        We believe that literacy is a fundamental human right. Our platform leverages technology to break down barriers, making education accessible, engaging, and effective for everyone, regardless of their background.
                    </p>
                </div>

                {/* Values Grid */}
                <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '3rem' }}>Core Values</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    marginBottom: '5rem'
                }}>
                    <ValueCard
                        icon={<Target size={32} color="#6366f1" />}
                        title="Accessibility"
                        desc="Designing for users with low literacy skills means prioritizing voice, intuitive icons, and simple flows."
                    />
                    <ValueCard
                        icon={<Globe size={32} color="#ec4899" />}
                        title="Inclusivity"
                        desc="Supporting multiple local languages to ensure learners can start their journey from a familiar place."
                    />
                    <ValueCard
                        icon={<Heart size={32} color="#ef4444" />}
                        title="Empowerment"
                        desc="Giving individuals the tools to read, write, and calculate, opening doors to new opportunities."
                    />
                    <ValueCard
                        icon={<Users size={32} color="#14b8a6" />}
                        title="Community"
                        desc="Building a network of volunteers and mentors to support learners every step of the way."
                    />
                </div>

                {/* Team / Story Section */}
                <div className="grid-cols-2" style={{ alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
                            Why We Started
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                            Millions of adults worldwide lack basic literacy skills. Traditional education methods often fail to reach them due to cost, location, or time constraints.
                        </p>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                            "Empower Illiterate" was born from the idea that a smartphone—a tool many already own—can become a personalized classroom. By combining AI-driven speech recognition with gamified learning, we are changing how literacy is taught.
                        </p>
                    </div>
                    <div className="glass-panel" style={{
                        height: '400px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute',
                            width: '300px',
                            height: '300px',
                            background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(0,0,0,0) 70%)',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)'
                        }} />
                        <span style={{ fontSize: '8rem', opacity: '0.1' }}>🤝</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ValueCard = ({ icon, title, desc }) => (
    <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-muted)' }}>{desc}</p>
    </div>
);

export default About;
