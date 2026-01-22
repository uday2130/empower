import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Plus, BookOpen, Trash2, Save } from 'lucide-react';

const CreateModule = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [level, setLevel] = useState('beginner');
    const [language, setLanguage] = useState('English');
    const [lessons, setLessons] = useState([{
        title: '',
        content: '',
        type: 'audio',
        order: 1,
        options: [],
        correctAnswer: ''
    }]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Check if user is admin/volunteer
    if (!user || (user.role !== 'admin' && user.role !== 'volunteer')) {
        return (
            <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
                <Navbar />
                <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Access Denied</h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                        Only mentors and admins can create modules.
                    </p>
                </div>
            </div>
        );
    }

    const addLesson = (type = 'audio') => {
        setLessons([...lessons, {
            title: '',
            content: '',
            type: type,
            order: lessons.length + 1,
            options: type === 'quiz' ? ['', '', ''] : [],
            correctAnswer: ''
        }]);
    };

    const addQuizQuestion = () => {
        addLesson('quiz');
    };

    const removeLesson = (index) => {
        const updated = lessons.filter((_, i) => i !== index);
        setLessons(updated.map((lesson, i) => ({ ...lesson, order: i + 1 })));
    };

    const updateLesson = (index, field, value) => {
        const updated = [...lessons];
        updated[index][field] = value;

        // If changing to quiz, initialize options
        if (field === 'type' && value === 'quiz' && updated[index].options.length === 0) {
            updated[index].options = ['', '', ''];
        }

        setLessons(updated);
    };

    const updateOption = (lessonIndex, optionIndex, value) => {
        const updated = [...lessons];
        updated[lessonIndex].options[optionIndex] = value;
        setLessons(updated);
    };

    const addOption = (lessonIndex) => {
        const updated = [...lessons];
        updated[lessonIndex].options.push('');
        setLessons(updated);
    };

    const removeOption = (lessonIndex, optionIndex) => {
        const updated = [...lessons];
        updated[lessonIndex].options = updated[lessonIndex].options.filter((_, i) => i !== optionIndex);
        setLessons(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/modules', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    title,
                    description,
                    level,
                    language,
                    lessons: lessons.filter(l => l.title && l.content)
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Module created successfully!');
                navigate('/modules');
            } else {
                setError(data.message || 'Failed to create module');
            }
        } catch (err) {
            setError('Error creating module');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '50px', minHeight: '100vh' }}>
            <Navbar />

            <div className="container">
                <div className="glass-panel fade-in" style={{ padding: '2rem', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <BookOpen color="var(--color-primary)" /> Create New Module
                    </h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                        Design a learning module for your students. Add lessons, quizzes, and interactive content.
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.2)',
                        border: '1px solid #ef4444',
                        color: '#fca5a5',
                        padding: '1rem',
                        borderRadius: '12px',
                        marginBottom: '1.5rem'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Module Details</h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                    placeholder="e.g., Basic Math Skills"
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '8px',
                                        color: 'white',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                    placeholder="Describe what students will learn..."
                                    rows={3}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '8px',
                                        color: 'white',
                                        fontSize: '1rem',
                                        resize: 'vertical'
                                    }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Level</label>
                                    <select
                                        value={level}
                                        onChange={(e) => setLevel(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            color: 'white',
                                            fontSize: '1rem'
                                        }}
                                    >
                                        <option value="beginner" style={{ background: '#1e293b' }}>Beginner</option>
                                        <option value="intermediate" style={{ background: '#1e293b' }}>Intermediate</option>
                                        <option value="advanced" style={{ background: '#1e293b' }}>Advanced</option>
                                    </select>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Language</label>
                                    <select
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            color: 'white',
                                            fontSize: '1rem'
                                        }}
                                    >
                                        <option value="English" style={{ background: '#1e293b' }}>English</option>
                                        <option value="Hindi" style={{ background: '#1e293b' }}>Hindi</option>
                                        <option value="Spanish" style={{ background: '#1e293b' }}>Spanish</option>
                                        <option value="French" style={{ background: '#1e293b' }}>French</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Lessons */}
                    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                            <h2 style={{ fontSize: '1.5rem' }}>Content ({lessons.length} items)</h2>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                <button type="button" onClick={() => addLesson('audio')} className="btn btn-primary">
                                    <Plus size={20} /> Add Lesson
                                </button>
                                <button
                                    type="button"
                                    onClick={addQuizQuestion}
                                    className="btn btn-ghost"
                                    style={{
                                        background: 'rgba(251, 191, 36, 0.1)',
                                        border: '1px solid rgba(251, 191, 36, 0.3)',
                                        color: '#fbbf24'
                                    }}
                                >
                                    <Plus size={20} /> Add Quiz Question
                                </button>
                            </div>
                        </div>

                        {lessons.map((lesson, index) => (
                            <div key={index} style={{
                                background: 'rgba(255,255,255,0.03)',
                                padding: '1.5rem',
                                borderRadius: '12px',
                                marginBottom: '1rem',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.2rem' }}>Lesson {index + 1}</h3>
                                    {lessons.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeLesson(index)}
                                            className="btn btn-ghost"
                                            style={{ padding: '0.5rem' }}
                                        >
                                            <Trash2 size={18} color="#ef4444" />
                                        </button>
                                    )}
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <input
                                        type="text"
                                        value={lesson.title}
                                        onChange={(e) => updateLesson(index, 'title', e.target.value)}
                                        placeholder="Lesson title"
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            color: 'white'
                                        }}
                                    />

                                    <select
                                        value={lesson.type}
                                        onChange={(e) => updateLesson(index, 'type', e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            color: 'white'
                                        }}
                                    >
                                        <option value="audio" style={{ background: '#1e293b' }}>Audio Lesson</option>
                                        <option value="interactive" style={{ background: '#1e293b' }}>Interactive</option>
                                        <option value="quiz" style={{ background: '#1e293b' }}>Quiz</option>
                                    </select>

                                    <textarea
                                        value={lesson.content}
                                        onChange={(e) => updateLesson(index, 'content', e.target.value)}
                                        placeholder={lesson.type === 'quiz' ? 'Question text' : 'Lesson content'}
                                        required
                                        rows={3}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            color: 'white',
                                            resize: 'vertical'
                                        }}
                                    />

                                    {lesson.type === 'quiz' && (
                                        <div style={{ marginTop: '1rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Answer Options</label>
                                            {lesson.options.map((option, optIdx) => (
                                                <input
                                                    key={optIdx}
                                                    type="text"
                                                    value={option}
                                                    onChange={(e) => updateOption(index, optIdx, e.target.value)}
                                                    placeholder={`Option ${optIdx + 1}`}
                                                    style={{
                                                        width: '100%',
                                                        padding: '0.75rem',
                                                        background: 'rgba(255,255,255,0.05)',
                                                        border: '1px solid rgba(255,255,255,0.1)',
                                                        borderRadius: '8px',
                                                        color: 'white',
                                                        marginBottom: '0.5rem'
                                                    }}
                                                />
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() => addOption(index)}
                                                className="btn btn-ghost"
                                                style={{ marginTop: '0.5rem' }}
                                            >
                                                <Plus size={16} /> Add Option
                                            </button>

                                            <input
                                                type="text"
                                                value={lesson.correctAnswer}
                                                onChange={(e) => updateLesson(index, 'correctAnswer', e.target.value)}
                                                placeholder="Correct answer (must match one option exactly)"
                                                required
                                                style={{
                                                    width: '100%',
                                                    padding: '0.75rem',
                                                    background: 'rgba(34, 197, 94, 0.1)',
                                                    border: '1px solid rgba(34, 197, 94, 0.3)',
                                                    borderRadius: '8px',
                                                    color: 'white',
                                                    marginTop: '1rem'
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary"
                        style={{ width: '100%', padding: '1rem', fontSize: '1.2rem', justifyContent: 'center' }}
                    >
                        <Save size={20} /> {loading ? 'Creating...' : 'Create Module'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateModule;
