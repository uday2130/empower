const CommunityPost = require('../models/CommunityPost.js');

// @desc    Get all posts
// @route   GET /api/community
// @access  Private
const getPosts = async (req, res) => {
    try {
        const posts = await CommunityPost.find().sort({ createdAt: -1 }).populate('user', 'name avatar');
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a post
// @route   POST /api/community
// @access  Private
const createPost = async (req, res) => {
    try {
        const newPost = new CommunityPost({
            title: req.body.title,
            content: req.body.content,
            type: req.body.type,
            user: req.user._id,
        });

        const post = await newPost.save();
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get post by ID
// @route   GET /api/community/:id
// @access  Private
const getPostById = async (req, res) => {
    try {
        const post = await CommunityPost.findById(req.params.id).populate('user', 'name');
        if (!post) return res.status(404).json({ message: 'Post not found' });
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Comment on a post
// @route   POST /api/community/:id/comment
// @access  Private
const addComment = async (req, res) => {
    try {
        const post = await CommunityPost.findById(req.params.id);

        if (post) {
            const comment = {
                user: req.user._id,
                text: req.body.text,
                name: req.user.name,
            };

            post.comments.unshift(comment);
            await post.save();
            res.json(post.comments);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getPosts, createPost, getPostById, addComment };
