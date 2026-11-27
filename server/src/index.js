import dns from "node:dns";

// Use Google DNS only for local development
if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}
import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/database.js';
import { ensureSeedData } from './seedData.js';

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters');
  await connectDatabase();
  await ensureSeedData();
  const port = Number(process.env.PORT || 5000);
  app.listen(port, '0.0.0.0', () => console.log(`MediNest API listening on ${port}`));
}
start().catch((error) => { console.error(error); process.exit(1); });
