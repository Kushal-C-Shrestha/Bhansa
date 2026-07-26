import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import { router } from './routes/index.js';

dotenv.config();

export const app = express();

app.use(helmet());

app.use(cors({ origin: '*' }));

app.use(express.json());

app.use('/api', router);
