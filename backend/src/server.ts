import dotenv from 'dotenv';
dotenv.config();

import app from './app';

const PORT = process.env.PORT || 3000;
const API_PREFIX = process.env.API_PREFIX || '';

app.listen(PORT, () => {
  if (API_PREFIX) {
    console.log(`Health check (externo): http://localhost${API_PREFIX}/health`);
  } else {
    console.log(`Health check (local): http://localhost:${PORT}/health`);
  }
});
