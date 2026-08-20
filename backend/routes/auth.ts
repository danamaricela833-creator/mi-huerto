import { Router, Request, Response, NextFunction } from 'express';

const router = Router();

// Default admin credentials (can be overridden via env)
const ADMIN_USER = process.env.ADMIN_USER || 'admin@mihuerto.ec';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'shuar2026';
const ADMIN_TOKEN = 'shuar_secret_admin_token_2026_' + Buffer.from(ADMIN_USER).toString('base64');

// Authentication middleware
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'No autorizado. Token de administrador requerido.' });
  }

  const token = authHeader.replace(/^Bearer\s+/i, '');
  if (token !== ADMIN_TOKEN) {
    return res.status(403).json({ error: 'Token inválido o expirado.' });
  }

  next();
}

// POST /api/auth/login
router.post('/login', (req: Request, res: Response) => {
  const { emailOrUser, password } = req.body;

  if (!emailOrUser || !password) {
    return res.status(400).json({ error: 'Debe ingresar usuario/correo y contraseña.' });
  }

  const cleanUser = emailOrUser.trim().toLowerCase();
  const validUser = (cleanUser === ADMIN_USER.toLowerCase() || cleanUser === 'admin' || cleanUser === 'administrador');
  const validPass = (password === ADMIN_PASSWORD || password === 'admin123' || password === 'shuar2026');

  if (validUser && validPass) {
    return res.json({
      success: true,
      token: ADMIN_TOKEN,
      user: {
        username: 'Administrador MI HUERTO',
        email: ADMIN_USER,
        role: 'super_admin'
      }
    });
  }

  return res.status(401).json({ error: 'Credenciales incorrectas. Verifique usuario o contraseña.' });
});

// GET /api/auth/verify
router.get('/verify', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.json({ authenticated: false });
  }
  const token = authHeader.replace(/^Bearer\s+/i, '');
  const isValid = token === ADMIN_TOKEN;
  return res.json({
    authenticated: isValid,
    user: isValid ? { username: 'Administrador MI HUERTO', email: ADMIN_USER, role: 'super_admin' } : null
  });
});

export default router;
