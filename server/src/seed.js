import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from './config/database.js';
import { ensureSeedData } from './seedData.js';
await connectDatabase();
await ensureSeedData();
console.log('Demo services and doctors seeded');
await mongoose.disconnect();
