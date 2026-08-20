import { Router, Request, Response } from 'express';
import { Store } from '../store.js';
import { requireAdmin } from './auth.js';

const router = Router();

// GET /api/products - public catalogue
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, search, all } = req.query;
    const onlyActive = all === 'true' ? false : true;
    const products = await Store.getAllProducts({
      category: category as string,
      search: search as string,
      onlyActive
    });
    res.json({ success: true, count: products.length, data: products });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al obtener productos' });
  }
});

// GET /api/products/:id - single product
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Store.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Producto ancestral no encontrado' });
    }
    res.json({ success: true, data: product });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al obtener producto' });
  }
});

// POST /api/products - admin create product
router.post('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const {
      name,
      shuarName,
      category,
      price,
      unit,
      stock,
      description,
      traditionalUses,
      benefits,
      originCommunity,
      preparationMethod,
      imageUrl,
      featured,
      isActive,
      weightGrams
    } = req.body;

    if (!name || !category || price === undefined || !unit) {
      return res.status(400).json({ error: 'Nombre, categoría, precio y unidad son obligatorios.' });
    }

    const created = await Store.createProduct({
      name,
      shuarName: shuarName || '',
      category,
      price: Number(price),
      unit,
      stock: Number(stock) || 0,
      description: description || '',
      traditionalUses: traditionalUses || '',
      benefits: Array.isArray(benefits) ? benefits : (benefits ? benefits.split(',').map((b: string) => b.trim()) : []),
      originCommunity: originCommunity || 'Comunidad Shuar Morona Santiago',
      preparationMethod: preparationMethod || '',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
      featured: Boolean(featured),
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      weightGrams: Number(weightGrams) || 500
    });

    res.status(201).json({ success: true, data: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al crear producto' });
  }
});

// PUT /api/products/:id - admin update product
router.put('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const updated = await Store.updateProduct(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Producto no encontrado para actualizar' });
    }
    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al actualizar producto' });
  }
});

// DELETE /api/products/:id - admin delete product
router.delete('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const deleted = await Store.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ success: true, message: 'Producto eliminado exitosamente' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al eliminar producto' });
  }
});

export default router;
