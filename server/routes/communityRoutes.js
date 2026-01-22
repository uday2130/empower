const express = require('express');
const router = express.Router();
const { getPosts, createPost, getPostById, addComment } = require('../controllers/communityController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/')
    .get(protect, getPosts)
    .post(protect, createPost);

router.route('/:id')
    .get(protect, getPostById);

router.route('/:id/comment')
    .post(protect, addComment);

module.exports = router;
