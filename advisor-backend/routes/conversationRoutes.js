import { Router } from 'express';
import {
  createConversation,
  sendMessage,
  getMessages,
  deleteConversation,
} from '../controllers/conversationController.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.use(auth);

router.post('/',                      createConversation);
router.post('/:id/messages',          sendMessage);
router.get('/:id/messages',           getMessages);
router.delete('/:id',                 deleteConversation);

export default router;
