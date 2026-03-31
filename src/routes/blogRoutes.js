const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        message: "Reading all blogs"
    });
});

module.exports = router;