const express = require('express');
const router = express.Router();
const { getModules, getModuleById, createModule, updateProgress, deleteModule } = require('../controllers/moduleController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

router.route('/')
    .get(getModules)
    .post(protect, admin, createModule);

router.route('/:id')
    .get(getModuleById)
    .delete(protect, admin, deleteModule);

router.route('/:id/progress')
    .post(protect, updateProgress);

module.exports = router;
