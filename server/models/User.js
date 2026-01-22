const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['learner', 'volunteer', 'admin'],
        default: 'learner',
    },
    nativeLanguage: {
        type: String,
        default: 'en',
    },
    progress: [{
        moduleId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Module',
        },
        completedLessons: [String], // IDs of completed lessons
        score: Number,
        isCompleted: {
            type: Boolean,
            default: false
        }
    }],
    badges: [String], // Array of badge names or IDs
}, {
    timestamps: true,
});

// Method to check password match
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Pre-save middleware to hash password
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);
module.exports = User;
