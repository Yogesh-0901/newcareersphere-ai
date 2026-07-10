import express from 'express';
import cors from 'cors';
import './config/env';
import apiRoutes from './routes';

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.use('/api', apiRoutes);

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[CareerSphere AI Backend] running on http://localhost:${PORT}`);
});
