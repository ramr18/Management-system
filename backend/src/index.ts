import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { resolve } from 'path';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import stockRoutes from './routes/stock.routes';
import orderRoutes from './routes/order.routes';
import cancellationRoutes from './routes/cancellation.routes';
import dashboardRoutes from './routes/dashboard.routes';

dotenv.config({ path: resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ message: 'Inventory Management System API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/orders', cancellationRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});