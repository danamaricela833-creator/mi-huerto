import { Product, Order, SiteSettings, ShippingCalculation } from '../types';

const API_BASE = '/api';

export const api = {
  // PRODUCTS
  async getProducts(params?: { category?: string; search?: string; all?: boolean }): Promise<Product[]> {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'todas') query.append('category', params.category);
    if (params?.search) query.append('search', params.search);
    if (params?.all) query.append('all', 'true');

    const res = await fetch(`${API_BASE}/products?${query.toString()}`);
    if (!res.ok) throw new Error('Error al cargar productos');
    const data = await res.json();
    return data.data || [];
  },

  async getProductById(id: string): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}`);
    if (!res.ok) throw new Error('Producto no encontrado');
    const data = await res.json();
    return data.data;
  },

  async createProduct(product: Partial<Product>, token: string): Promise<Product> {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(product)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Error al crear producto');
    }
    const data = await res.json();
    return data.data;
  },

  async updateProduct(id: string, product: Partial<Product>, token: string): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(product)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Error al actualizar producto');
    }
    const data = await res.json();
    return data.data;
  },

  async deleteProduct(id: string, token: string): Promise<void> {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Error al eliminar producto');
    }
  },

  // SHIPPING
  async calculateShipping(params: {
    destinationType: 'nacional' | 'internacional';
    country: string;
    provinceOrState: string;
    totalWeightGrams: number;
    subtotal: number;
  }): Promise<ShippingCalculation> {
    const res = await fetch(`${API_BASE}/shipping/calculate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    if (!res.ok) throw new Error('Error al calcular costo de envío');
    const data = await res.json();
    return data.data;
  },

  // ORDERS
  async createOrder(orderData: any): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Error al registrar pedido');
    }
    const data = await res.json();
    return data.data;
  },

  async trackOrder(identifier: string): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders/track/${encodeURIComponent(identifier)}`);
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Pedido no encontrado');
    }
    const data = await res.json();
    return data.data;
  },

  async getAdminOrders(token: string): Promise<Order[]> {
    const res = await fetch(`${API_BASE}/orders`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Error al cargar pedidos');
    const data = await res.json();
    return data.data || [];
  },

  async updateOrderStatus(id: string, updates: any, token: string): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(updates)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Error al actualizar estado del pedido');
    }
    const data = await res.json();
    return data.data;
  },

  // SETTINGS & FIREBASE
  async getSettings(): Promise<{ settings: SiteSettings; firebase: any }> {
    const res = await fetch(`${API_BASE}/settings`);
    if (!res.ok) throw new Error('Error al cargar configuraciones');
    const data = await res.json();
    return { settings: data.data, firebase: data.firebase };
  },

  async updateSettings(settings: Partial<SiteSettings>, token: string): Promise<SiteSettings> {
    const res = await fetch(`${API_BASE}/settings`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(settings)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Error al guardar configuraciones');
    }
    const data = await res.json();
    return data.data;
  },

  // AUTH
  async adminLogin(credentials: { emailOrUser: string; password: string }): Promise<{ token: string; user: any }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Credenciales inválidas');
    }
    return await res.json();
  },

  async verifyToken(token: string): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/auth/verify`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      return Boolean(data.authenticated);
    } catch {
      return false;
    }
  }
};
