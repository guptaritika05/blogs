const express = require('express');
const Blog = require('../models/blogModel');
const authenticate = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

router.post('/', authenticate, async (req, res) => {
  const blog = new Blog(req.body);
  await blog.save();
  res.status(201).json(blog);
});

router.put('/:id', authenticate, async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(blog);
});

router.delete('/:id', authenticate, async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: 'Blog deleted successfully' });
});

module.exports = router;
