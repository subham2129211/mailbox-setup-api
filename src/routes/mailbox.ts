import express from 'express';
import { auth } from '../middleware/auth';
import { db } from '../db';

interface AuthRequest extends express.Request {
  user?: any;
}

const router = express.Router();

// Create mailbox
router.post('/', auth, (req: AuthRequest, res) => {
  const { mailbox_name } = req.body;
  const userId = req.user?.userId;

  if (!mailbox_name) return res.status(400).json({ message: 'Mailbox name is required' });

  db.query('INSERT INTO mailboxes (user_id, mailbox_name) VALUES (?, ?)', [userId, mailbox_name], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'Mailbox created' });
  });
});

// Get mailboxes
router.get('/', auth, (req: AuthRequest, res) => {
  const userId = req.user?.userId;

  db.query('SELECT * FROM mailboxes WHERE user_id = ?', [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

export default router;
