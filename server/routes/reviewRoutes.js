import express from 'express';
import {
  getReviews,
  getDestinationReviews,
  createReview,
  updateReview,
  deleteReview,
} from '../controllers/reviewController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get reviews with filtering
router.get('/:type/:id', getReviews);

// Legacy route for backward compatibility
router.get('/destination/:destinationId', getDestinationReviews);

router.route('/')
  .post(protect, createReview);

router.route('/:id')
  .put(protect, updateReview)
  .delete(protect, deleteReview);

export default router;
