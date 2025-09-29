const express = require('express');
const router = express.Router();
const Auth = require('../Controllers/Authentic');

// Authentication routes

router.post('/register',Auth.register);
router.post('/login',Auth.login);
// router.get('/admin',Auth.getAdmin);

module.exports = router;