const express = require('express');
const { getUserBooks, addBookToLibrary } = require('../controllers/userController');

const router = express.Router();

router.get('/:email/books', getUserBooks);
router.post('/:email/books', addBookToLibrary);

module.exports = router;