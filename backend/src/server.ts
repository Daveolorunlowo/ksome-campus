import dotenv from 'dotenv';
dotenv.config();

import { getJwtSecret } from './utils/jwt';
getJwtSecret();

import app from './app';

const port = process.env.PORT || 5000;

const server = app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}...`);
});

process.on('unhandledRejection', (err: any) => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
