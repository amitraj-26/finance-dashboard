// src/app.js
import express from 'express';
import cors from 'cors';
import adminRoutes from './routes/admin.routes.js';

import authRoutes from './routes/auth.routes.js';
import recordRoutes from './routes/record.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
// import adminRoutes from './routes/admin.routes.js';
// app.use('/api/admin', adminRoutes);

const app = express();

app.use(cors({
    origin: '*'
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/admin', adminRoutes);

export default app;