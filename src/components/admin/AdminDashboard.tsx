import React, { useState, useEffect } from 'react';
import {
  Package,
  ShoppingBag,
  Settings,
  Database,
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  LogOut,
  Truck,
  CheckCircle,
  Clock,
  Search,
  Eye,
  Save,
  Sparkles,
  Server,
  MapPin,
  DollarSign
} from 'lucide-react';
import { Product, Order, SiteSettings, OrderStatus } from '../../types';
import { api } from '../../services/api';
import { ProductFormModal } from './ProductFormModal';
import { OrderDetailsModal } from './OrderDetailsModal';

interface AdminDashboardProps {
  token: string;
  onLogout: () => void;
  onViewStore: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ token, onLogout, onViewStore }) => {
  const [activeTab, setActiveTab] = useState<'productos' | 'pedidos' | 'personalizacion' | 'firebase'>('productos');
  
  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [firebaseInfo, setFirebaseInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filters & Search
  const [productSearch, setProductSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('todos');

  // Modals
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Settings form
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState('');

  // Load all admin data
  const loadData = async () => {
    setIsLoading(true);
    try {
      const [prodsData, ordersData, settingsData] = await Promise.all([
        api.getProducts({ all: true }),
        api.getAdminOrders(token),
        api.getSettings()
      ]);
      setProducts(prodsData);
      setOrders(ordersData);
      setSettings(settingsData.settings);
      setSettingsForm(settingsData.settings);
      setFirebaseInfo(settingsData.firebase);
    } catch (err: any) {
      console.error('Error loading admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [token]);

  // Product actions
  const handleSaveProduct = async (productData: Partial<Product>) => {
    if (editingProduct) {
      await api.updateProduct(editingProduct.id, productData, token);
    } else {
      await api.createProduct(productData, token);
    }
    await loadData();
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de eliminar el producto ancestral "${name}"?`)) {
      try {
        await api.deleteProduct(id, token);
        await loadData();
      } catch (err: any) {
        alert(err.message || 'Error al eliminar producto');
      }
    }
  };

  // Order actions
  const handleUpdateOrderStatus = async (orderId: string, updates: any) => {
    await api.updateOrderStatus(orderId, updates, token);
    await loadData();
    if (selectedOrder && selectedOrder.id === orderId) {
      const refreshed = await api.trackOrder(orderId);
      setSelectedOrder(refreshed);
    }
  };

  // Settings actions
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;

    setIsSavingSettings(true);
    setSettingsMessage('');
    try {
      const updated = await api.updateSettings(settingsForm, token);
      setSettings(updated);
      setSettingsForm(updated);
      setSettingsMessage('✅ ¡Configuración y personalización del sitio guardadas con éxito!');
      setTimeout(() => setSettingsMessage(''), 4000);
    } catch (err: any) {
      setSettingsMessage('❌ Error al guardar configuraciones: ' + err.message);
    } finally {
      setIsSavingSettings(false);
    }
  };

  // Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'pendiente' || o.status === 'en_preparacion').length;
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    (p.shuarName && p.shuarName.toLowerCase().includes(productSearch.toLowerCase())) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter(o => {
    if (orderStatusFilter === 'todos') return true;
    return o.status === orderStatusFilter;
  });

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
      
      {/* Top Navbar */}
      <header className="bg-stone-900 border-b border-amber-800/40 sticky top-0 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-800 flex items-center justify-center font-serif font-black text-amber-300 border border-emerald-500/40">
                MH
              </div>
              <div>
                <h1 className="font-serif font-bold text-base text-amber-100 flex items-center gap-2">
                  <span>Panel de Control MI HUERTO</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800/50">
                    Admin
                  </span>
                </h1>
                <p className="text-[10px] text-emerald-400">
                  Comercialización Shuar • Morona Santiago
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onViewStore}
                className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-amber-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-stone-700 transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Ver Tienda</span>
              </button>

              <button
                onClick={onLogout}
                className="px-3 py-1.5 bg-red-950/80 hover:bg-red-900 text-red-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-red-800/60 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Cerrar Sesión</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>Catálogo Total</span>
              <Package className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-black text-amber-100">{products.length}</p>
            <p className="text-[11px] text-stone-400">Medicinales, frutales y comida verde</p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>Pedidos Recibidos</span>
              <ShoppingBag className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-black text-amber-100">{orders.length}</p>
            <p className="text-[11px] text-stone-400">{pendingOrdersCount} pendientes de envío</p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>Ventas Acumuladas</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-black text-amber-300">${totalRevenue.toFixed(2)}</p>
            <p className="text-[11px] text-stone-400">Moneda en USD</p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>Base de Datos</span>
              <Database className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-sm font-bold text-stone-200 truncate">
              {firebaseInfo?.isConfigured ? 'Firestore Conectado' : 'Storage Dinámico'}
            </p>
            <p className="text-[10px] text-emerald-400">SDK Admin v14+ Activo</p>
          </div>

        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-stone-800 space-x-1 sm:space-x-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('productos')}
            className={`pb-3 px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'productos'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Productos ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('pedidos')}
            className={`pb-3 px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'pedidos'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Pedidos & Envíos ({orders.length})</span>
            {pendingOrdersCount > 0 && (
              <span className="px-2 py-0.2 text-[10px] bg-red-600 text-white rounded-full font-black">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('personalizacion')}
            className={`pb-3 px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'personalizacion'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Personalización del Sitio</span>
          </button>

          <button
            onClick={() => setActiveTab('firebase')}
            className={`pb-3 px-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'firebase'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Server className="w-4 h-4" />
            <span>Firebase Admin & Firestore</span>
          </button>
        </div>

        {/* TAB 1: PRODUCTOS CRUD */}
        {activeTab === 'productos' && (
          <div className="space-y-4 animate-in fade-in">
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  placeholder="Filtrar por nombre o categoría..."
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-9 pr-4 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                />
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <button
                onClick={() => {
                  setEditingProduct(null);
                  setIsProductModalOpen(true);
                }}
                className="w-full sm:w-auto px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Agregar Nuevo Producto Shuar</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-stone-950 text-stone-400 border-b border-stone-800">
                    <tr>
                      <th className="p-3.5">Producto</th>
                      <th className="p-3.5">Categoría</th>
                      <th className="p-3.5">Origen Shuar</th>
                      <th className="p-3.5 text-center">Precio</th>
                      <th className="p-3.5 text-center">Stock</th>
                      <th className="p-3.5 text-center">Estado</th>
                      <th className="p-3.5 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/80">
                    {filteredProducts.map(product => (
                      <tr key={product.id} className="hover:bg-stone-800/40 transition-colors">
                        <td className="p-3.5 flex items-center gap-3">
                          <img
                            src={product.imageUrl}
                            alt=""
                            className="w-10 h-10 rounded-lg object-cover bg-stone-950 shrink-0 border border-stone-700"
                          />
                          <div>
                            <p className="font-bold text-stone-200">{product.name}</p>
                            {product.shuarName && (
                              <p className="text-[10px] text-amber-300/80">Shuar: {product.shuarName}</p>
                            )}
                          </div>
                        </td>

                        <td className="p-3.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            product.category === 'medicinales'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                              : product.category === 'frutales'
                              ? 'bg-red-950 text-red-300 border border-red-800'
                              : 'bg-amber-950 text-amber-300 border border-amber-800'
                          }`}>
                            {product.category}
                          </span>
                        </td>

                        <td className="p-3.5 text-stone-400">
                          {product.originCommunity}
                        </td>

                        <td className="p-3.5 text-center font-bold text-amber-300">
                          ${product.price.toFixed(2)} <span className="text-[10px] text-stone-500 font-normal">/{product.unit}</span>
                        </td>

                        <td className="p-3.5 text-center">
                          <span className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                            product.stock > 10
                              ? 'bg-stone-800 text-emerald-400'
                              : product.stock > 0
                              ? 'bg-amber-950 text-amber-300'
                              : 'bg-red-950 text-red-400'
                          }`}>
                            {product.stock} un.
                          </span>
                        </td>

                        <td className="p-3.5 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            product.isActive
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : 'bg-stone-800 text-stone-500'
                          }`}>
                            {product.isActive ? 'Activo' : 'Inactivo'}
                          </span>
                        </td>

                        <td className="p-3.5 text-right space-x-2">
                          <button
                            onClick={() => {
                              setEditingProduct(product);
                              setIsProductModalOpen(true);
                            }}
                            className="p-1.5 text-stone-300 hover:text-amber-300 bg-stone-800 hover:bg-stone-700 rounded-lg transition-colors cursor-pointer"
                            title="Editar Producto"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id, product.name)}
                            className="p-1.5 text-stone-300 hover:text-red-400 bg-stone-800 hover:bg-stone-700 rounded-lg transition-colors cursor-pointer"
                            title="Eliminar Producto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: PEDIDOS & ENVÍOS */}
        {activeTab === 'pedidos' && (
          <div className="space-y-4 animate-in fade-in">
            
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-400">Filtrar por estado:</span>
                <select
                  value={orderStatusFilter}
                  onChange={e => setOrderStatusFilter(e.target.value)}
                  className="bg-stone-900 border border-stone-800 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                >
                  <option value="todos">Todos los Estados</option>
                  <option value="pendiente">⏳ Pendientes</option>
                  <option value="en_preparacion">🌿 En Preparación</option>
                  <option value="enviado">📦 Despachados</option>
                  <option value="en_transito">🚚 En Tránsito</option>
                  <option value="entregado">✅ Entregados</option>
                  <option value="cancelado">❌ Cancelados</option>
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-stone-950 text-stone-400 border-b border-stone-800">
                    <tr>
                      <th className="p-3.5">Código de Pedido</th>
                      <th className="p-3.5">Cliente</th>
                      <th className="p-3.5">Destino</th>
                      <th className="p-3.5">Total Cobrado</th>
                      <th className="p-3.5 text-center">Estado de Envío</th>
                      <th className="p-3.5 text-center">Courier / Tracking</th>
                      <th className="p-3.5 text-right">Detalle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/80">
                    {filteredOrders.map(order => (
                      <tr key={order.id} className="hover:bg-stone-800/40 transition-colors">
                        <td className="p-3.5">
                          <p className="font-mono font-bold text-amber-300">{order.orderNumber}</p>
                          <p className="text-[10px] text-stone-500">{new Date(order.createdAt).toLocaleDateString('es-EC')}</p>
                        </td>

                        <td className="p-3.5">
                          <p className="font-bold text-stone-200">{order.customer.fullName}</p>
                          <p className="text-[10px] text-stone-400">{order.customer.phone}</p>
                        </td>

                        <td className="p-3.5">
                          <p className="text-stone-200">{order.customer.city}, {order.customer.country}</p>
                          <span className="text-[10px] text-stone-400 uppercase">{order.customer.destinationType}</span>
                        </td>

                        <td className="p-3.5 font-bold text-emerald-400">
                          ${order.total.toFixed(2)} USD
                        </td>

                        <td className="p-3.5 text-center">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            order.status === 'entregado'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                              : order.status === 'en_transito'
                              ? 'bg-sky-950 text-sky-300 border border-sky-700'
                              : order.status === 'enviado'
                              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700'
                              : order.status === 'en_preparacion'
                              ? 'bg-amber-950 text-amber-300 border border-amber-700'
                              : order.status === 'cancelado'
                              ? 'bg-red-950 text-red-400 border border-red-800'
                              : 'bg-stone-800 text-stone-300 border border-stone-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>

                        <td className="p-3.5 text-center">
                          <p className="text-stone-300 truncate max-w-[140px]">{order.carrier || 'Comunitario'}</p>
                          {order.trackingNumber ? (
                            <span className="font-mono text-[10px] text-amber-300 font-bold">{order.trackingNumber}</span>
                          ) : (
                            <span className="text-[10px] text-stone-500">Sin guía asignada</span>
                          )}
                        </td>

                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-amber-300 rounded-lg text-xs font-semibold flex items-center gap-1 ml-auto cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Gestionar</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: PERSONALIZACIÓN DEL SITIO */}
        {activeTab === 'personalizacion' && settingsForm && (
          <form onSubmit={handleSaveSettings} className="space-y-6 animate-in fade-in max-w-4xl">
            
            {settingsMessage && (
              <div className="p-4 rounded-xl bg-stone-900 border border-amber-500/50 text-amber-200 text-xs font-bold">
                {settingsMessage}
              </div>
            )}

            <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-4">
              <h3 className="font-serif font-bold text-base text-amber-200 border-b border-stone-800 pb-2">
                1. Identidad Visual & Logotipo
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">Nombre de la Plataforma:</label>
                  <input
                    type="text"
                    value={settingsForm.siteName}
                    onChange={e => setSettingsForm({ ...settingsForm, siteName: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">Eslogan / Subtítulo:</label>
                  <input
                    type="text"
                    value={settingsForm.tagline}
                    onChange={e => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">URL del Logotipo (Dejar vacío para el logo nativo Shuar MH):</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={settingsForm.logoUrl}
                    onChange={e => setSettingsForm({ ...settingsForm, logoUrl: e.target.value })}
                    placeholder="https://..."
                    className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                  {settingsForm.logoUrl && (
                    <img src={settingsForm.logoUrl} alt="Preview" className="h-9 w-auto rounded bg-stone-950 p-1 border border-stone-700" />
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">Aviso Destacado Superior:</label>
                <input
                  type="text"
                  value={settingsForm.featuredNotice}
                  onChange={e => setSettingsForm({ ...settingsForm, featuredNotice: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-4">
              <h3 className="font-serif font-bold text-base text-amber-200 border-b border-stone-800 pb-2">
                2. Textos Informativos & Sabiduría Shuar
              </h3>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">Texto Sobre Nosotros / Misión Comunitaria:</label>
                <textarea
                  rows={3}
                  value={settingsForm.aboutUsText}
                  onChange={e => setSettingsForm({ ...settingsForm, aboutUsText: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">Texto de Cosmovisión Shuar & Nunkui:</label>
                <textarea
                  rows={3}
                  value={settingsForm.shuarHeritageText}
                  onChange={e => setSettingsForm({ ...settingsForm, shuarHeritageText: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-4">
              <h3 className="font-serif font-bold text-base text-amber-200 border-b border-stone-800 pb-2">
                3. Contacto & Tarifas de Envío
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">Email de Contacto:</label>
                  <input
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={e => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">Teléfono:</label>
                  <input
                    type="text"
                    value={settingsForm.contactPhone}
                    onChange={e => setSettingsForm({ ...settingsForm, contactPhone: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">WhatsApp (sin signos):</label>
                  <input
                    type="text"
                    value={settingsForm.whatsappNumber}
                    onChange={e => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-stone-800">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">Tarifa Base Nacional ($):</label>
                  <input
                    type="number"
                    step="0.5"
                    value={settingsForm.shippingRates.nacionalBase}
                    onChange={e => setSettingsForm({
                      ...settingsForm,
                      shippingRates: { ...settingsForm.shippingRates, nacionalBase: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">Base Internacional América ($):</label>
                  <input
                    type="number"
                    step="1"
                    value={settingsForm.shippingRates.internacionalAmericasBase}
                    onChange={e => setSettingsForm({
                      ...settingsForm,
                      shippingRates: { ...settingsForm.shippingRates, internacionalAmericasBase: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-300">Base Internacional Global ($):</label>
                  <input
                    type="number"
                    step="1"
                    value={settingsForm.shippingRates.internacionalGlobalBase}
                    onChange={e => setSettingsForm({
                      ...settingsForm,
                      shippingRates: { ...settingsForm.shippingRates, internacionalGlobalBase: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSavingSettings}
              className="px-8 py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSavingSettings ? 'Guardando Personalización...' : 'Guardar Todos los Cambios'}</span>
            </button>

          </form>
        )}

        {/* TAB 4: FIREBASE & FIRESTORE INFO */}
        {activeTab === 'firebase' && (
          <div className="space-y-6 animate-in fade-in max-w-3xl">
            <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-sky-950 text-sky-400 border border-sky-800/40">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-amber-200">
                    Estado de Firebase Admin SDK & Base de Datos Firestore
                  </h3>
                  <p className="text-xs text-stone-400">
                    Configuración de conexión según los requisitos arquitectónicos
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-2 text-xs text-stone-300 font-mono">
                <p>• Database URL: <span className="text-amber-300">{firebaseInfo?.databaseURL || 'https://mi-huerto-7b7b4-default-rtdb.firebaseio.com'}</span></p>
                <p>• SDK Version: <span className="text-emerald-400">{firebaseInfo?.sdk || 'firebase-admin v14+'}</span></p>
                <p>• Estado Firestore: <span className={firebaseInfo?.isConfigured ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                  {firebaseInfo?.isConfigured ? 'CONECTADO Y ACTIVO' : 'MODO LOCAL CON COMPATIBILIDAD TOTAL FIRESTORE'}
                </span></p>
              </div>

              <div className="space-y-2 text-xs text-stone-300 leading-relaxed">
                <h4 className="font-bold text-stone-100">Plantilla de Conexión en Backend:</h4>
                <pre className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
{`const admin = require("firebase-admin");
const serviceAccount = require("./path/to/serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://mi-huerto-7b7b4-default-rtdb.firebaseio.com"
});`}
                </pre>
                <p className="text-stone-400 text-[11px]">
                  El backend soporta tanto Firestore en la nube como almacenamiento de respaldo con persistencia en caliente, garantizando que el catálogo de productos y los pedidos de los clientes permanezcan seguros en todo momento.
                </p>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Product Create / Edit Modal */}
      <ProductFormModal
        isOpen={isProductModalOpen}
        onClose={() => {
          setIsProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
        productToEdit={editingProduct}
      />

      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateOrderStatus}
      />

    </div>
  );
};
