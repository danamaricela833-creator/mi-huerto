import { Router, Request, Response } from 'express';
import { Store } from '../store.js';
import { requireAdmin } from './auth.js';

const router = Router();

// GET /api/orders - list all orders (Admin only)
router.get('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const orders = await Store.getAllOrders();
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al obtener pedidos' });
  }
});

// GET /api/orders/track/:identifier - public tracking by orderNumber or id
router.get('/track/:identifier', async (req: Request, res: Response) => {
  try {
    const order = await Store.getOrderById(req.params.identifier);
    if (!order) {
      return res.status(404).json({ error: 'Pedido no encontrado. Verifique el código ingresado.' });
    }
    res.json({ success: true, data: order });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al rastrear pedido' });
  }
});

// GET /api/orders/:id - single order
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const order = await Store.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    res.json({ success: true, data: order });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al obtener pedido' });
  }
});

// POST /api/orders - public checkout creation
router.post('/', async (req: Request, res: Response) => {
  try {
    const { customer, items, subtotal, shippingCost, total, paymentMethod } = req.body;

    if (!customer || !items || !items.length) {
      return res.status(400).json({ error: 'Datos de cliente y productos requeridos para el pedido.' });
    }

    if (!customer.fullName || !customer.email || !customer.phone || !customer.streetAddress || !customer.city) {
      return res.status(400).json({ error: 'Todos los campos de contacto y dirección son requeridos.' });
    }

    const newOrder = await Store.createOrder({
      customer,
      items,
      subtotal: Number(subtotal) || 0,
      shippingCost: Number(shippingCost) || 0,
      total: Number(total) || 0,
      currency: 'USD',
      status: 'pendiente',
      paymentMethod: paymentMethod || 'transferencia',
      paymentStatus: paymentMethod === 'tarjeta_stripe' ? 'completado' : 'pendiente',
      carrier: customer.destinationType === 'internacional' ? 'DHL Express Internacional' : 'Servientrega Amazonía Express',
      estimatedDeliveryDate: new Date(Date.now() + (customer.destinationType === 'internacional' ? 86400000 * 6 : 86400000 * 3)).toISOString().split('T')[0]
    });

    res.status(201).json({
      success: true,
      message: '¡Pedido registrado con éxito! Tu pedido ancestral está en proceso.',
      data: newOrder
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al procesar el pedido' });
  }
});

// PUT /api/orders/:id/status - update status and tracking (Admin only)
router.put('/:id/status', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { status, trackingNumber, carrier, adminNotes } = req.body;

    const updated = await Store.updateOrderStatus(req.params.id, {
      status,
      trackingNumber,
      carrier,
      adminNotes
    });

    if (!updated) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al actualizar estado de entrega' });
  }
});

export default router;
