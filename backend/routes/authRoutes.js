const express = require('express');
const { register, login, demoAuth } = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/', demoAuth); // Demo auth endpoint

module.exports = router;