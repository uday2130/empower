import React from 'react';
import Navbar from '../components/Navbar';
import { Users, Heart, MessageCircle } from 'lucide-react';

const Community = () => {
    return (
        <div style={{ paddingTop: '100px', paddingBottom: '50px', minHeight: '100vh' }}>
            <Navbar />
            <div className="container">
                <div className="glass-panel fade-in" style={{ padding: '3rem', textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{
                        background: 'rgba(99, 102, 241, 0.2)',
                        width: '80px', height: '80px',
                        borderRadius: '50%',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        marginBottom: '1.5rem'
                    }}>
                        <Users size={40} color="#818cf8" />
                    </div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Community Hub</h1>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        Connect with volunteers, mentors, and fellow learners. Get help, share your progress, and be part of the change.
                    </p>
                </div>

                <div className="grid-cols-2">
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: 'rgba(20, 184, 166, 0.2)', padding: '0.8rem', borderRadius: '12px' }}>
                                <Heart size={24} color="#14b8a6" />
                            </div>
                            <h2 style={{ fontSize: '1.5rem' }}>Find a Volunteer</h2>
                        </div>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                            Need help with a lesson? Request a one-on-one session with a verified volunteer in your local language.
                        </p>
                        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Request Help</button>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '0.8rem', borderRadius: '12px' }}>
                                <MessageCircle size={24} color="#ec4899" />
                            </div>
                            <h2 style={{ fontSize: '1.5rem' }}>Discussion Forum</h2>
                        </div>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                            Join conversations, ask questions, and share your success stories with the community.
                        </p>
                        <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>Visit Forum</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Community;
