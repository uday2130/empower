const mongoose = require('mongoose');

const lessonSchema = mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true }, // Question text for quizzes
    type: {
        type: String,
        enum: ['video', 'audio', 'interactive', 'quiz'],
        default: 'interactive'
    },
    order: { type: Number, required: true },
    options: [String], // Array of possible answers
    correctAnswer: String // The correct answer text
});

const moduleSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    level: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'beginner',
    },
    language: {
        type: String,
        required: true, // e.g., 'en', 'es', 'hi'
    },
    lessons: [lessonSchema],
    thumbnail: {
        type: String, // URL to image
    }
}, {
    timestamps: true,
});

const Module = mongoose.model('Module', moduleSchema);
module.exports = Module;
