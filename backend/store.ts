import fs from 'fs';
import path from 'path';
import { Product, Order, SiteSettings, OrderStatus } from './types.js';
import { initialProducts, initialSiteSettings } from './data/seedData.js';
import { getFirestoreDB } from './firebase.js';

const DATA_DIR = path.join(process.cwd(), '.data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.warn('Could not create data dir:', e);
  }
}

// In-memory caches
let productsCache: Product[] = [];
let ordersCache: Order[] = [];
let settingsCache: SiteSettings = { ...initialSiteSettings };

function loadLocalData() {
  try {
    if (fs.existsSync(PRODUCTS_FILE)) {
      productsCache = JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf8'));
    } else {
      productsCache = [...initialProducts];
      saveProductsLocal();
    }
  } catch (e) {
    productsCache = [...initialProducts];
  }

  try {
    if (fs.existsSync(ORDERS_FILE)) {
      ordersCache = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
    } else {
      // Seed sample recent orders
      ordersCache = [
        {
          id: 'ord-1001',
          orderNumber: 'MH-2026-001',
          customer: {
            fullName: 'María Elena Salazar',
            email: 'maria.salazar@example.com',
            phone: '+593 98 765 4321',
            destinationType: 'nacional',
            country: 'Ecuador',
            provinceOrState: 'Pichincha',
            city: 'Quito',
            streetAddress: 'Av. Amazonas N24-102 y Colón',
            postalCode: '170518',
            referenceNotes: 'Entregar en portería del edificio'
          },
          items: [
            {
              productId: 'prod-med-01',
              productName: 'Jengibre Amazónico Silvestre',
              price: 4.50,
              quantity: 2,
              unit: 'kg fresco',
              imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80'
            },
            {
              productId: 'prod-ver-04',
              productName: 'Yuca Dulce de Chicha y Cocina',
              price: 2.00,
              quantity: 3,
              unit: 'atado 2kg',
              imageUrl: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=800&q=80'
            }
          ],
          subtotal: 15.00,
          shippingCost: 5.70,
          total: 20.70,
          currency: 'USD',
          status: 'en_transito',
          paymentMethod: 'transferencia',
          paymentStatus: 'completado',
          trackingNumber: 'SERVI-EC-883921',
          carrier: 'Servientrega Amazonía Express',
          estimatedDeliveryDate: '2026-08-22',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 5).toISOString()
        },
        {
          id: 'ord-1002',
          orderNumber: 'MH-2026-002',
          customer: {
            fullName: 'Dr. Arthur Campbell',
            email: 'arthur.campbell@oxford-research.org',
            phone: '+44 7700 900077',
            destinationType: 'internacional',
            country: 'Reino Unido (UK)',
            provinceOrState: 'Oxfordshire',
            city: 'Oxford',
            streetAddress: '14 Banbury Road, Ethnobotany Lab',
            postalCode: 'OX2 6NN',
            referenceNotes: 'Muestras para conservación botánica y estudio etnográfico'
          },
          items: [
            {
              productId: 'prod-med-02',
              productName: 'Piripiri Sagrado',
              price: 9.00,
              quantity: 2,
              unit: 'frasco gotero 50ml',
              imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'
            },
            {
              productId: 'prod-fru-05',
              productName: 'Cacao del Monte Nativo (Cacao Blanco)',
              price: 8.50,
              quantity: 4,
              unit: 'granos secos 500g',
              imageUrl: 'https://images.unsplash.com/photo-1548811258-305149eb0f3f?auto=format&fit=crop&w=800&q=80'
            }
          ],
          subtotal: 52.00,
          shippingCost: 38.00,
          total: 90.00,
          currency: 'USD',
          status: 'en_preparacion',
          paymentMethod: 'tarjeta_stripe',
          paymentStatus: 'completado',
          trackingNumber: 'DHL-INT-992147 Shuar-Cargo',
          carrier: 'DHL Express International',
          estimatedDeliveryDate: '2026-08-27',
          createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 4).toISOString()
        }
      ];
      saveOrdersLocal();
    }
  } catch (e) {
    ordersCache = [];
  }

  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      settingsCache = { ...initialSiteSettings, ...JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8')) };
    } else {
      settingsCache = { ...initialSiteSettings };
      saveSettingsLocal();
    }
  } catch (e) {
    settingsCache = { ...initialSiteSettings };
  }
}

function saveProductsLocal() {
  try {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(productsCache, null, 2), 'utf8');
  } catch (e) {
    console.warn('Error saving products locally:', e);
  }
}

function saveOrdersLocal() {
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(ordersCache, null, 2), 'utf8');
  } catch (e) {
    console.warn('Error saving orders locally:', e);
  }
}

function saveSettingsLocal() {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settingsCache, null, 2), 'utf8');
  } catch (e) {
    console.warn('Error saving settings locally:', e);
  }
}

// Initial load
loadLocalData();

export const Store = {
  // PRODUCTS
  async getAllProducts(options?: { category?: string; search?: string; onlyActive?: boolean }): Promise<Product[]> {
    const db = getFirestoreDB();
    if (db) {
      try {
        let query: any = db.collection('products');
        if (options?.onlyActive) {
          query = query.where('isActive', '==', true);
        }
        if (options?.category && options.category !== 'todas') {
          query = query.where('category', '==', options.category);
        }
        const snapshot = await query.get();
        if (!snapshot.empty) {
          const list: Product[] = [];
          snapshot.forEach((doc: any) => list.push({ id: doc.id, ...doc.data() } as Product));
          return list;
        }
      } catch (err) {
        console.warn('Firestore query fallback to memory cache:', err);
      }
    }

    let list = [...productsCache];
    if (options?.onlyActive) {
      list = list.filter(p => p.isActive);
    }
    if (options?.category && options.category !== 'todas') {
      list = list.filter(p => p.category === options.category);
    }
    if (options?.search) {
      const q = options.search.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        (p.shuarName && p.shuarName.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q) ||
        p.traditionalUses.toLowerCase().includes(q) ||
        p.originCommunity.toLowerCase().includes(q)
      );
    }
    return list;
  },

  async getProductById(id: string): Promise<Product | null> {
    const db = getFirestoreDB();
    if (db) {
      try {
        const doc = await db.collection('products').doc(id).get();
        if (doc.exists) {
          return { id: doc.id, ...doc.data() } as Product;
        }
      } catch (e) {
        console.warn('Firestore getProductById fallback:', e);
      }
    }
    return productsCache.find(p => p.id === id) || null;
  },

  async createProduct(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
    const id = 'prod-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 6);
    const newProduct: Product = {
      ...productData,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const db = getFirestoreDB();
    if (db) {
      try {
        await db.collection('products').doc(id).set(newProduct);
      } catch (e) {
        console.warn('Firestore createProduct fallback:', e);
      }
    }

    productsCache.unshift(newProduct);
    saveProductsLocal();
    return newProduct;
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
    const index = productsCache.findIndex(p => p.id === id);
    if (index === -1) return null;

    const updated: Product = {
      ...productsCache[index],
      ...updates,
      id,
      updatedAt: new Date().toISOString()
    };

    const db = getFirestoreDB();
    if (db) {
      try {
        await db.collection('products').doc(id).set(updated, { merge: true });
      } catch (e) {
        console.warn('Firestore updateProduct fallback:', e);
      }
    }

    productsCache[index] = updated;
    saveProductsLocal();
    return updated;
  },

  async deleteProduct(id: string): Promise<boolean> {
    const index = productsCache.findIndex(p => p.id === id);
    if (index === -1) return false;

    const db = getFirestoreDB();
    if (db) {
      try {
        await db.collection('products').doc(id).delete();
      } catch (e) {
        console.warn('Firestore deleteProduct fallback:', e);
      }
    }

    productsCache.splice(index, 1);
    saveProductsLocal();
    return true;
  },

  // ORDERS
  async getAllOrders(): Promise<Order[]> {
    const db = getFirestoreDB();
    if (db) {
      try {
        const snapshot = await db.collection('orders').orderBy('createdAt', 'desc').get();
        if (!snapshot.empty) {
          const list: Order[] = [];
          snapshot.forEach((doc: any) => list.push({ id: doc.id, ...doc.data() } as Order));
          return list;
        }
      } catch (e) {
        console.warn('Firestore getAllOrders fallback:', e);
      }
    }
    return [...ordersCache].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async getOrderById(id: string): Promise<Order | null> {
    const db = getFirestoreDB();
    if (db) {
      try {
        const doc = await db.collection('orders').doc(id).get();
        if (doc.exists) {
          return { id: doc.id, ...doc.data() } as Order;
        }
      } catch (e) {
        console.warn('Firestore getOrderById fallback:', e);
      }
    }
    return ordersCache.find(o => o.id === id || o.orderNumber === id) || null;
  },

  async createOrder(orderInput: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    const timestamp = Date.now();
    const orderNumber = `MH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const id = `ord-${timestamp.toString(36)}-${Math.random().toString(36).substring(2, 5)}`;

    const newOrder: Order = {
      ...orderInput,
      id,
      orderNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Reduce stock for products
    for (const item of newOrder.items) {
      const prod = productsCache.find(p => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    }
    saveProductsLocal();

    const db = getFirestoreDB();
    if (db) {
      try {
        await db.collection('orders').doc(id).set(newOrder);
      } catch (e) {
        console.warn('Firestore createOrder fallback:', e);
      }
    }

    ordersCache.unshift(newOrder);
    saveOrdersLocal();
    return newOrder;
  },

  async updateOrderStatus(id: string, updates: { status: OrderStatus; trackingNumber?: string; carrier?: string; adminNotes?: string }): Promise<Order | null> {
    const index = ordersCache.findIndex(o => o.id === id || o.orderNumber === id);
    if (index === -1) return null;

    const updated: Order = {
      ...ordersCache[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    const db = getFirestoreDB();
    if (db) {
      try {
        await db.collection('orders').doc(ordersCache[index].id).set(updated, { merge: true });
      } catch (e) {
        console.warn('Firestore updateOrderStatus fallback:', e);
      }
    }

    ordersCache[index] = updated;
    saveOrdersLocal();
    return updated;
  },

  // SETTINGS
  async getSettings(): Promise<SiteSettings> {
    const db = getFirestoreDB();
    if (db) {
      try {
        const doc = await db.collection('settings').doc('general').get();
        if (doc.exists) {
          return { ...settingsCache, ...doc.data() } as SiteSettings;
        }
      } catch (e) {
        console.warn('Firestore getSettings fallback:', e);
      }
    }
    return { ...settingsCache };
  },

  async updateSettings(newSettings: Partial<SiteSettings>): Promise<SiteSettings> {
    settingsCache = {
      ...settingsCache,
      ...newSettings
    };

    const db = getFirestoreDB();
    if (db) {
      try {
        await db.collection('settings').doc('general').set(settingsCache, { merge: true });
      } catch (e) {
        console.warn('Firestore updateSettings fallback:', e);
      }
    }

    saveSettingsLocal();
    return { ...settingsCache };
  }
};
