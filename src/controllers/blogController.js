const blogService = require('../services/blogService');

exports.getBlogs = (req, res) => {
    const blogs = blogService.getAll();
    res.json(blogs);
};