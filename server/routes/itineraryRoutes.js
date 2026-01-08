import express from 'express';
import {
  getItineraries,
  getMyItineraries,
  getItineraryById,
  createItinerary,
  updateItinerary,
  deleteItinerary,
} from '../controllers/itineraryController.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getItineraries)
  .post(protect, createItinerary);

router.get('/my', protect, getMyItineraries);

router.route('/:id')
  .get(optionalAuth, getItineraryById)
  .put(protect, updateItinerary)
  .delete(protect, deleteItinerary);

export default router;
