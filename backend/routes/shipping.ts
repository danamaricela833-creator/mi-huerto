import { Router, Request, Response } from 'express';
import { Store } from '../store.js';

const router = Router();

// Dynamic shipping calculator endpoint
router.post('/calculate', async (req: Request, res: Response) => {
  try {
    const { destinationType, country, provinceOrState, totalWeightGrams, subtotal } = req.body;
    const settings = await Store.getSettings();
    const rates = settings.shippingRates;

    const weightKg = Math.max(0.5, (totalWeightGrams || 1000) / 1000);
    let shippingCost = 0;
    let estimatedDays = '2-4 días hábiles';
    let courier = 'Servientrega Amazonía Express';

    if (destinationType === 'nacional') {
      const isMoronaSantiago = (provinceOrState || '').toLowerCase().includes('morona') || (provinceOrState || '').toLowerCase().includes('sucúa') || (provinceOrState || '').toLowerCase().includes('macas');
      
      if (isMoronaSantiago && subtotal >= rates.nacionalLocalFreeThreshold) {
        shippingCost = 0;
        courier = 'Entrega Directa Comunitaria Shuar';
        estimatedDays = 'Mismo día / 24 horas';
      } else {
        // Base rate + weight rate
        shippingCost = rates.nacionalBase + (weightKg > 1 ? (weightKg - 1) * rates.nacionalPerKg : 0);
        shippingCost = Math.round(shippingCost * 100) / 100;
        estimatedDays = isMoronaSantiago ? '24-48 horas' : '2-4 días hábiles a nivel nacional';
      }
    } else {
      // International
      const isAmericas = ['estados unidos', 'usa', 'united states', 'colombia', 'perú', 'peru', 'chile', 'méxico', 'mexico', 'canadá', 'canada', 'argentina', 'brasil'].some(c => (country || '').toLowerCase().includes(c));
      
      if (isAmericas) {
        shippingCost = rates.internacionalAmericasBase + (weightKg > 1 ? (weightKg - 1) * rates.internacionalAmericasPerKg : 0);
        courier = 'DHL Express Internacional / FedEx Amazon';
        estimatedDays = '4-7 días hábiles';
      } else {
        shippingCost = rates.internacionalGlobalBase + (weightKg > 1 ? (weightKg - 1) * rates.internacionalGlobalPerKg : 0);
        courier = 'DHL Express Global / Certificado Fitosanitario';
        estimatedDays = '6-10 días hábiles';
      }
      shippingCost = Math.round(shippingCost * 100) / 100;
    }

    res.json({
      success: true,
      data: {
        destinationType,
        country: country || 'Ecuador',
        provinceOrState: provinceOrState || '',
        weightKg: Number(weightKg.toFixed(2)),
        shippingCost,
        currency: 'USD',
        courier,
        estimatedDays,
        freeShippingApplied: shippingCost === 0
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error calculando costo de envío' });
  }
});

export default router;
