import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AuthContext from '../context/AuthContext';
import { Play, Pause, ChevronLeft, ChevronRight, CheckCircle, Volume2, Award, X } from 'lucide-react';

const ModulePlayer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [module, setModule] = useState(null);
    const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(true);
    const [completed, setCompleted] = useState(false);

    // Quiz state
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [score, setScore] = useState(0);
    const [totalQuizzes, setTotalQuizzes] = useState(0);

    useEffect(() => {
        const fetchModule = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/modules/${id}`);
                const data = await response.json();
                if (response.ok) {
                    setModule(data);
                    // Count total quiz questions
                    const quizCount = data.lessons.filter(l => l.type === 'quiz').length;
                    setTotalQuizzes(quizCount);
                } else {
                    console.error('Failed to fetch module');
                }
            } catch (error) {
                console.error('Error:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchModule();
    }, [id]);

    const speak = (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onend = () => setIsPlaying(false);
            setIsPlaying(true);
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleQuizSubmit = () => {
        if (!selectedAnswer) return;

        const currentLesson = module.lessons[currentLessonIndex];
        const correct = selectedAnswer === currentLesson.correctAnswer;
        setIsCorrect(correct);
        setShowResult(true);

        if (correct) {
            setScore(prev => prev + 1);
            speak('Correct! Well done!');
        } else {
            speak('Not quite right. Try again next time!');
        }
    };

    const handleNext = () => {
        // Save progress for current lesson before moving to next
        if (user && module) {
            saveProgress(currentLessonIndex, false);
        }

        if (currentLessonIndex < module.lessons.length - 1) {
            setCurrentLessonIndex(prev => prev + 1);
            setIsPlaying(false);
            setSelectedAnswer(null);
            setShowResult(false);
            window.speechSynthesis.cancel();
        } else {
            setCompleted(true);
            if (totalQuizzes > 0) {
                const percentage = Math.round((score / totalQuizzes) * 100);
                speak(`Module completed! You scored ${score} out of ${totalQuizzes}. That's ${percentage} percent!`);
            }
        }
    };

    const handlePrev = () => {
        if (currentLessonIndex > 0) {
            setCurrentLessonIndex(prev => prev - 1);
            setIsPlaying(false);
            setSelectedAnswer(null);
            setShowResult(false);
            window.speechSynthesis.cancel();
        }
    };

    const saveProgress = async (lessonIndex, isComplete = false) => {
        if (!user) return;

        try {
            const currentLesson = module.lessons[lessonIndex];
            await fetch(`http://localhost:5000/api/modules/${id}/progress`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    lessonId: currentLesson._id || `lesson-${lessonIndex}`,
                    completed: isComplete,
                    totalQuizzes: isComplete ? totalQuizzes : 0,
                    quizScore: isComplete ? score : 0
                })
            });
        } catch (error) {
            console.error('Error saving progress:', error);
        }
    };

    const handleFinish = async () => {
        if (!user) return;

        try {
            const response = await fetch(`http://localhost:5000/api/modules/${id}/progress`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    completed: true,
                    totalQuizzes: totalQuizzes,
                    quizScore: score
                })
            });

            const data = await response.json();

            if (response.ok && data.newBadges && data.newBadges.length > 0) {
                speak(`Congratulations! You earned the ${data.newBadges[0]} badge!`);
            }
        } catch (error) {
            console.error('Error saving progress:', error);
        }

        navigate('/modules');
    };

    if (loading) return <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>Loading...</div>;
    if (!module) return <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>Module not found</div>;

    const currentLesson = module.lessons[currentLessonIndex];
    const isQuiz = currentLesson.type === 'quiz';

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '50px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            <div className="container" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="glass-panel fade-in" style={{
                    width: '100%',
                    maxWidth: '800px',
                    padding: '2rem',
                    minHeight: '500px',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    {/* Header */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        paddingBottom: '1rem',
                        marginBottom: '2rem'
                    }}>
                        <div>
                            <h2 style={{ fontSize: '1.2rem', color: 'var(--color-primary)' }}>{module.title}</h2>
                            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                                Lesson {currentLessonIndex + 1} of {module.lessons.length}
                            </span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            {totalQuizzes > 0 && (
                                <div style={{
                                    background: 'rgba(251, 191, 36, 0.2)',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    <Award size={16} color="#fbbf24" />
                                    <span style={{ fontSize: '0.9rem' }}>{score}/{totalQuizzes}</span>
                                </div>
                            )}
                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {isQuiz ? <Award size={20} color="#fbbf24" /> : currentLesson.type === 'audio' ? <Volume2 size={20} /> : <CheckCircle size={20} />}
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '2rem' }}>
                        {completed ? (
                            <div className="fade-in">
                                <div style={{
                                    width: '100px', height: '100px',
                                    background: 'var(--color-accent)',
                                    borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 2rem'
                                }}>
                                    <CheckCircle size={60} color="white" />
                                </div>
                                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Module Completed!</h1>
                                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                                    You have successfully finished this module.
                                </p>
                                {totalQuizzes > 0 && (
                                    <div style={{
                                        background: 'rgba(251, 191, 36, 0.1)',
                                        padding: '1.5rem',
                                        borderRadius: '16px',
                                        marginBottom: '2rem'
                                    }}>
                                        <Award size={40} color="#fbbf24" style={{ marginBottom: '1rem' }} />
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Quiz Score</h3>
                                        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fbbf24' }}>
                                            {score}/{totalQuizzes} ({Math.round((score / totalQuizzes) * 100)}%)
                                        </p>
                                    </div>
                                )}
                                <button onClick={handleFinish} className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
                                    Back to Dashboard
                                </button>
                            </div>
                        ) : isQuiz ? (
                            <>
                                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>{currentLesson.title}</h1>

                                <div style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '2rem',
                                    borderRadius: '20px',
                                    width: '100%',
                                    marginTop: '1rem'
                                }}>
                                    <p style={{ fontSize: '1.5rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                                        {currentLesson.content}
                                    </p>

                                    <button
                                        onClick={() => speak(currentLesson.content)}
                                        className="btn btn-ghost"
                                        style={{ marginBottom: '2rem' }}
                                    >
                                        <Volume2 size={20} /> Listen to Question
                                    </button>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
                                        {currentLesson.options?.map((option, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => !showResult && setSelectedAnswer(option)}
                                                disabled={showResult}
                                                style={{
                                                    padding: '1.5rem',
                                                    borderRadius: '12px',
                                                    border: selectedAnswer === option
                                                        ? '2px solid var(--color-primary)'
                                                        : '1px solid rgba(255,255,255,0.1)',
                                                    background: showResult
                                                        ? option === currentLesson.correctAnswer
                                                            ? 'rgba(34, 197, 94, 0.2)'
                                                            : selectedAnswer === option
                                                                ? 'rgba(239, 68, 68, 0.2)'
                                                                : 'rgba(255,255,255,0.05)'
                                                        : selectedAnswer === option
                                                            ? 'rgba(99, 102, 241, 0.2)'
                                                            : 'rgba(255,255,255,0.05)',
                                                    color: 'white',
                                                    fontSize: '1.2rem',
                                                    cursor: showResult ? 'default' : 'pointer',
                                                    transition: 'all 0.3s ease',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between'
                                                }}
                                            >
                                                <span>{option}</span>
                                                {showResult && option === currentLesson.correctAnswer && (
                                                    <CheckCircle size={24} color="#22c55e" />
                                                )}
                                                {showResult && selectedAnswer === option && option !== currentLesson.correctAnswer && (
                                                    <X size={24} color="#ef4444" />
                                                )}
                                            </button>
                                        ))}
                                    </div>

                                    {!showResult && (
                                        <button
                                            onClick={handleQuizSubmit}
                                            disabled={!selectedAnswer}
                                            className="btn btn-primary"
                                            style={{
                                                width: '100%',
                                                marginTop: '2rem',
                                                opacity: selectedAnswer ? 1 : 0.5,
                                                cursor: selectedAnswer ? 'pointer' : 'not-allowed'
                                            }}
                                        >
                                            Submit Answer
                                        </button>
                                    )}

                                    {showResult && (
                                        <div style={{
                                            marginTop: '2rem',
                                            padding: '1.5rem',
                                            borderRadius: '12px',
                                            background: isCorrect ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                            border: `1px solid ${isCorrect ? '#22c55e' : '#ef4444'}`
                                        }}>
                                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: isCorrect ? '#22c55e' : '#ef4444' }}>
                                                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                                            </h3>
                                            <p style={{ color: 'var(--color-text-muted)' }}>
                                                {isCorrect
                                                    ? 'Great job! You got it right.'
                                                    : `The correct answer is: ${currentLesson.correctAnswer}`
                                                }
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>{currentLesson.title}</h1>

                                <div style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '2rem',
                                    borderRadius: '20px',
                                    width: '100%',
                                    marginTop: '1rem'
                                }}>
                                    <p style={{ fontSize: '1.5rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                                        {currentLesson.content}
                                    </p>

                                    <button
                                        onClick={() => speak(currentLesson.content)}
                                        className={`btn ${isPlaying ? 'btn-ghost' : 'btn-primary'}`}
                                        style={{
                                            borderRadius: '50%',
                                            width: '80px',
                                            height: '80px',
                                            padding: 0,
                                            justifyContent: 'center',
                                            boxShadow: isPlaying ? 'none' : '0 0 30px var(--color-primary-glow)'
                                        }}
                                    >
                                        {isPlaying ? <Pause size={32} /> : <Play size={32} fill="currentColor" />}
                                    </button>
                                    <p style={{ marginTop: '1rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                                        Tap to Listen
                                    </p>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Footer / Navigation */}
                    {!completed && (
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '2rem',
                            paddingTop: '2rem',
                            borderTop: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            <button
                                onClick={handlePrev}
                                disabled={currentLessonIndex === 0}
                                className="btn btn-ghost"
                                style={{ opacity: currentLessonIndex === 0 ? 0.5 : 1 }}
                            >
                                <ChevronLeft size={20} /> Previous
                            </button>

                            <button
                                onClick={handleNext}
                                disabled={isQuiz && !showResult}
                                className="btn btn-primary"
                                style={{ opacity: (isQuiz && !showResult) ? 0.5 : 1 }}
                            >
                                {currentLessonIndex === module.lessons.length - 1 ? 'Finish' : 'Next'} <ChevronRight size={20} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModulePlayer;
