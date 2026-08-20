import { Router, Request, Response } from 'express';
import { Store } from '../store.js';
import { requireAdmin } from './auth.js';
import { getFirebaseStatus } from '../firebase.js';

const router = Router();

// GET /api/settings - public site settings
router.get('/', async (req: Request, res: Response) => {
  try {
    const settings = await Store.getSettings();
    const firebaseInfo = getFirebaseStatus();
    res.json({ success: true, data: settings, firebase: firebaseInfo });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al obtener configuraciones' });
  }
});

// PUT /api/settings - admin update settings
router.put('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const updated = await Store.updateSettings(req.body);
    res.json({ success: true, message: 'Configuración de MI HUERTO actualizada', data: updated });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al actualizar configuraciones' });
  }
});

export default router;
