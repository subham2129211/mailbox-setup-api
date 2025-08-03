import express from 'express';
import authRoutes from './routes/auth';
import mailboxRoutes from './routes/mailbox';
import cors from 'cors';

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

// Register routes
app.use('/api/auth', authRoutes);
app.use('/api/mailbox', mailboxRoutes);

app.listen(PORT, () => {
  console.log(` API running at http://localhost:${PORT}`);
});