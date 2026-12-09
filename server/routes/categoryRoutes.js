/**
 * Express router for /api/categories menu category endpoints.
 */
const express = require('express');
const router = express.Router();
const {
  getCategories,
  createCategory,
  updateCategory,
  archiveCategory,
} = require('../controllers/categoryController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.route('/')
  .get(getCategories)
  .post(protect, adminOnly, createCategory);

router.route('/:id')
  .put(protect, adminOnly, updateCategory)
  .delete(protect, adminOnly, archiveCategory);

module.exports = router;
