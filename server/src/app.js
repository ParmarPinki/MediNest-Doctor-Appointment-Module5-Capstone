import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import catalogRoutes from './routes/catalog.js';
import appointmentRoutes from './routes/appointments.js';

const app = express();
app.disable('x-powered-by');
// Render and similar platforms terminate TLS at a reverse proxy.
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
app.use(helmet());
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((v) => v.trim()).filter(Boolean);
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.includes(origin)) callback(null, true);
  else callback(new Error('CORS origin is not allowed'));
} }));
app.use(express.json({ limit: '32kb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'MediNest API' }));
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api', catalogRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, _req, res, _next) => {
  if (error.message?.startsWith('Unsupported ')) return res.status(400).json({ message: error.message });
  if (error.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ message: 'File is too large. See upload limits.' });
  if (error.code === 11000) return res.status(409).json({ message: 'This record already exists or the time slot is taken' });
  if (error.name === 'CastError') return res.status(400).json({ message: 'Invalid data provided' });
  if (error.message === 'CORS origin is not allowed') return res.status(403).json({ message: error.message });
  console.error(error);
  res.status(500).json({ message: 'Something went wrong on the server' });
});
export default app;
