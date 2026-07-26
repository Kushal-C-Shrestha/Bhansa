import { Router } from 'express';

export const router = Router();

router.get('/', (req, res) => {
  console.log(req);
  res.send('API is running...');
});
