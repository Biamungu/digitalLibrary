const express = require('express');
const { getBooks, getBookById, seedBooks } = require('../controllers/bookController');

const router = express.Router();

router.get('/', getBooks);
router.get('/:id', getBookById);
router.post('/seed-books', seedBooks);

module.exports = router;