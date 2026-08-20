import React, { useState, useEffect } from 'react';
import { X, Sparkles, Image, Check, AlertCircle } from 'lucide-react';
import { Product, ProductCategory } from '../../types';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: Partial<Product>) => Promise<void>;
  productToEdit?: Product | null;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  productToEdit
}) => {
  const [formData, setFormData] = useState({
    name: '',
    shuarName: '',
    category: 'medicinales' as ProductCategory,
    price: 4.50,
    unit: 'kg fresco',
    stock: 50,
    weightGrams: 1000,
    originCommunity: 'Centro Shuar Wampuik, Morona Santiago',
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    description: '',
    traditionalUses: '',
    preparationMethod: '',
    benefitsString: '',
    featured: false,
    isActive: true
  });

  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        name: productToEdit.name,
        shuarName: productToEdit.shuarName || '',
        category: productToEdit.category,
        price: productToEdit.price,
        unit: productToEdit.unit,
        stock: productToEdit.stock,
        weightGrams: productToEdit.weightGrams || 1000,
        originCommunity: productToEdit.originCommunity,
        imageUrl: productToEdit.imageUrl,
        description: productToEdit.description,
        traditionalUses: productToEdit.traditionalUses,
        preparationMethod: productToEdit.preparationMethod || '',
        benefitsString: (productToEdit.benefits || []).join(', '),
        featured: Boolean(productToEdit.featured),
        isActive: productToEdit.isActive
      });
    } else {
      setFormData({
        name: '',
        shuarName: '',
        category: 'medicinales',
        price: 5.00,
        unit: 'kg',
        stock: 40,
        weightGrams: 1000,
        originCommunity: 'Comunidad Shuar de Sucúa',
        imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
        description: '',
        traditionalUses: '',
        preparationMethod: '',
        benefitsString: '100% Orgánico, Cosecha Tradicional Shuar',
        featured: false,
        isActive: true
      });
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const quickImagePresets = [
    { label: 'Jengibre / Rizoma', url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80' },
    { label: 'Hierbas / Piripiri', url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80' },
    { label: 'Cúrcuma Dorada', url: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80' },
    { label: 'Frutas / Guaba', url: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80' },
    { label: 'Cacao Amazónico', url: 'https://images.unsplash.com/photo-1548811258-305149eb0f3f?auto=format&fit=crop&w=800&q=80' },
    { label: 'Yuca / Tubérculos', url: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=800&q=80' },
    { label: 'Plátano / Guineo', url: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg('El nombre del producto es obligatorio.');
      return;
    }

    setIsSaving(true);
    setErrorMsg('');

    try {
      const benefits = formData.benefitsString
        .split(',')
        .map(b => b.trim())
        .filter(Boolean);

      await onSave({
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        weightGrams: Number(formData.weightGrams),
        benefits
      });
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Error al guardar el producto');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-stone-900 border border-amber-800/40 rounded-2xl shadow-2xl overflow-hidden text-stone-100 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800/40">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-amber-100">
                {productToEdit ? 'Editar Producto Ancestral' : 'Crear Nuevo Producto Shuar'}
              </h3>
              <p className="text-xs text-stone-400">
                Información botánica, cosmovisión y gestión de inventario
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-5 sm:p-8 space-y-6">
          
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-700/60 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-300">Nombre Comercial (Español) *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ej: Jengibre Amazónico Silvestre"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-amber-300">Nombre en Lengua Shuar (Chicham)</label>
              <input
                type="text"
                value={formData.shuarName}
                onChange={e => setFormData({ ...formData, shuarName: e.target.value })}
                placeholder="Ej: Jinjira / Aja"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-amber-200 focus:border-amber-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-300">Categoría Shuar *</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value as ProductCategory })}
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:border-emerald-500 outline-none"
              >
                <option value="medicinales">🌿 Medicinales y Sagrados</option>
                <option value="frutales">🍈 Frutales Amazónicos</option>
                <option value="comida_verde">🍠 Comida Verde (Tubérculos y Vástagos)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-300">Comunidad de Origen *</label>
              <input
                type="text"
                value={formData.originCommunity}
                onChange={e => setFormData({ ...formData, originCommunity: e.target.value })}
                placeholder="Ej: Centro Shuar Wampuik, Morona Santiago"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">Precio ($ USD) *</label>
                <input
                  type="number"
                  step="0.05"
                  required
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">Unidad de Venta *</label>
                <input
                  type="text"
                  required
                  value={formData.unit}
                  onChange={e => setFormData({ ...formData, unit: e.target.value })}
                  placeholder="kg, frasco 50ml, atado"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">Stock Disponible</label>
                <input
                  type="number"
                  required
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-300">Peso en gramos (para envíos)</label>
                <input
                  type="number"
                  value={formData.weightGrams}
                  onChange={e => setFormData({ ...formData, weightGrams: parseInt(e.target.value) || 500 })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

          </div>

          {/* Image URL & Presets */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-300 block">URL de Imagen del Producto:</label>
            <div className="flex gap-2">
              <input
                type="url"
                value={formData.imageUrl}
                onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://..."
                className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
              />
              {formData.imageUrl && (
                <img src={formData.imageUrl} alt="" className="w-9 h-9 rounded-lg object-cover bg-stone-950 border border-stone-700 shrink-0" />
              )}
            </div>
            
            {/* Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10px] text-stone-400 py-1">Imágenes sugeridas:</span>
              {quickImagePresets.map(preset => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFormData({ ...formData, imageUrl: preset.url })}
                  className="text-[10px] px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 border border-stone-700 transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-stone-300">Descripción del Producto:</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Breve reseña botánica y origen ecológico..."
              className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-xs text-stone-100 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* Traditional Uses */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-amber-300">Usos Tradicionales & Sabiduría Shuar (Uwishin):</label>
            <textarea
              rows={2}
              value={formData.traditionalUses}
              onChange={e => setFormData({ ...formData, traditionalUses: e.target.value })}
              placeholder="Cómo lo utilizan tradicionalmente las familias y sabios Shuar..."
              className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-xs text-stone-100 focus:border-amber-500 outline-none"
            />
          </div>

          {/* Preparation / Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-300">Modo de Consumo / Preparación:</label>
              <input
                type="text"
                value={formData.preparationMethod}
                onChange={e => setFormData({ ...formData, preparationMethod: e.target.value })}
                placeholder="Ej: Infusión, cocido en hojas, extracto..."
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-300">Beneficios Clave (separados por coma):</label>
              <input
                type="text"
                value={formData.benefitsString}
                onChange={e => setFormData({ ...formData, benefitsString: e.target.value })}
                placeholder="Antiinflamatorio, Digestivo, 100% Orgánico"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
              />
            </div>
          </div>

          {/* Status toggles */}
          <div className="flex items-center gap-6 pt-2 border-t border-stone-800">
            <label className="flex items-center gap-2 text-xs text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={e => setFormData({ ...formData, isActive: e.target.checked })}
                className="rounded text-emerald-500"
              />
              <span>Producto Activo en Tienda</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={e => setFormData({ ...formData, featured: e.target.checked })}
                className="rounded text-amber-500"
              />
              <span>Destacar en Portada</span>
            </label>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-stone-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-medium transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              {isSaving ? 'Guardando...' : 'Guardar Producto'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
