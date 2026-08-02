const express = require('express');

const router = express.Router();

const { login, regester } = require('../controllers/auth')

router.post('/regester', regester);
router.post('/login', login);


module.exports = router;