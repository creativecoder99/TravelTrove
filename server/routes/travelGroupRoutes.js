import express from 'express';
import {
  getGroups,
  getGroupById,
  createGroup,
  joinGroup,
  joinByInviteLink,
  leaveGroup,
  updateGroup,
  deleteGroup,
  getGroupMessages,
  sendGroupMessage,
} from '../controllers/travelGroupController.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(optionalAuth, getGroups)
  .post(protect, createGroup);

router.post('/join-by-invite', protect, joinByInviteLink);

router.route('/:id')
  .get(getGroupById)
  .put(protect, updateGroup)
  .delete(protect, deleteGroup);

router.post('/:id/join', protect, joinGroup);
router.post('/:id/leave', protect, leaveGroup);

// Message routes
router.get('/:id/messages', protect, getGroupMessages);
router.post('/:id/messages', protect, sendGroupMessage);

export default router;
