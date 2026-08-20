import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { initializeFirebase } from './backend/firebase.js';
import authRoutes from './backend/routes/auth.js';
import productsRoutes from './backend/routes/products.js';
import ordersRoutes from './backend/routes/orders.js';
import shippingRoutes from './backend/routes/shipping.js';
import settingsRoutes from './backend/routes/settings.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Firebase Admin SDK
  initializeFirebase();

  // Middleware
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      app: 'MI HUERTO - Productos Ancestrales Shuar',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  });

  // Backend API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/products', productsRoutes);
  app.use('/api/orders', ordersRoutes);
  app.use('/api/shipping', shippingRoutes);
  app.use('/api/settings', settingsRoutes);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌿 [MI HUERTO] Servidor ejecutándose en http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Error starting MI HUERTO server:', err);
});
