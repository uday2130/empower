const Module = require('../models/Module.js');
const User = require('../models/User.js');

// @desc    Get all modules
// @route   GET /api/modules
// @access  Public
const getModules = async (req, res) => {
    try {
        const language = req.query.language || 'English';
        // Case insensitive search
        let modules = await Module.find({
            language: { $regex: new RegExp(`^${language}$`, 'i') }
        });

        // If no modules found for the user's language, return all modules
        if (modules.length === 0) {
            modules = await Module.find({});
        }

        res.json(modules);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get module by ID
// @route   GET /api/modules/:id
// @access  Public
const getModuleById = async (req, res) => {
    try {
        const module = await Module.findById(req.params.id);
        if (module) {
            res.json(module);
        } else {
            res.status(404).json({ message: 'Module not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a module
// @route   POST /api/modules
// @access  Private/Admin
const createModule = async (req, res) => {
    const { title, description, level, language, lessons } = req.body;
    try {
        const module = new Module({
            title,
            description,
            level,
            language,
            lessons
        });
        const createdModule = await module.save();
        res.status(201).json(createdModule);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user progress for a module
// @route   POST /api/modules/:id/progress
// @access  Private
const updateProgress = async (req, res) => {
    const { lessonId, score, completed, totalQuizzes, quizScore } = req.body;
    const userId = req.user._id;
    const moduleId = req.params.id;

    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Check if progress for this module exists
        const moduleProgressIndex = user.progress.findIndex(p => p.moduleId.toString() === moduleId);

        if (moduleProgressIndex > -1) {
            // Update existing progress
            const progress = user.progress[moduleProgressIndex];
            if (lessonId && !progress.completedLessons.includes(lessonId)) {
                progress.completedLessons.push(lessonId);
            }
            progress.score = score || progress.score;
            if (completed) progress.isCompleted = true;
            user.progress[moduleProgressIndex] = progress;
        } else {
            // Create new progress entry
            user.progress.push({
                moduleId: moduleId,
                completedLessons: lessonId ? [lessonId] : [],
                score: score || 0,
                isCompleted: completed || false
            });
        }

        // Award badges based on performance
        if (completed && totalQuizzes > 0) {
            const percentage = (quizScore / totalQuizzes) * 100;

            // Perfect Score Badge
            if (percentage === 100 && !user.badges.includes('Perfect Score')) {
                user.badges.push('Perfect Score');
            }

            // Quiz Master Badge (90%+)
            if (percentage >= 90 && !user.badges.includes('Quiz Master')) {
                user.badges.push('Quiz Master');
            }

            // Fast Learner Badge (80%+)
            if (percentage >= 80 && !user.badges.includes('Fast Learner')) {
                user.badges.push('Fast Learner');
            }

            // First Module Badge
            const completedModules = user.progress.filter(p => p.isCompleted).length;
            if (completedModules === 1 && !user.badges.includes('First Steps')) {
                user.badges.push('First Steps');
            }

            // Module Champion Badge (5 modules completed)
            if (completedModules >= 5 && !user.badges.includes('Module Champion')) {
                user.badges.push('Module Champion');
            }
        }

        await user.save();
        res.json({
            progress: user.progress,
            badges: user.badges,
            newBadges: user.badges.slice(-1) // Return newly awarded badges
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a module
// @route   DELETE /api/modules/:id
// @access  Private/Admin
const deleteModule = async (req, res) => {
    try {
        const module = await Module.findById(req.params.id);

        if (!module) {
            return res.status(404).json({ message: 'Module not found' });
        }

        await Module.findByIdAndDelete(req.params.id);
        res.json({ message: 'Module deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getModules, getModuleById, createModule, updateProgress, deleteModule };
