import React, { useState } from 'react';
import { Lock, ShieldCheck, ArrowLeft, Key, UserCheck, Sparkles, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

interface AdminLoginProps {
  onLoginSuccess: (token: string, user: any) => void;
  onBackToStore: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToStore }) => {
  const [emailOrUser, setEmailOrUser] = useState('admin@mihuerto.ec');
  const [password, setPassword] = useState('shuar2026');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await api.adminLogin({ emailOrUser, password });
      if (res.token) {
        localStorage.setItem('mi_huerto_admin_token', res.token);
        onLoginSuccess(res.token, res.user);
      }
    } catch (err: any) {
      setError(err.message || 'Credenciales incorrectas');
    } finally {
      setIsLoading(false);
    }
  };

  const setPresetCredentials = () => {
    setEmailOrUser('admin@mihuerto.ec');
    setPassword('shuar2026');
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background aura */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-950/40 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 space-y-4 text-center">
        <button
          onClick={onBackToStore}
          className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-300 transition-colors mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a la Tienda Pública</span>
        </button>

        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-800 to-amber-900 mx-auto flex items-center justify-center text-amber-300 shadow-xl border border-emerald-500/40">
          <ShieldCheck className="w-8 h-8" />
        </div>

        <div>
          <h2 className="font-serif text-3xl font-black text-amber-100 tracking-tight">
            Panel de Control MI HUERTO
          </h2>
          <p className="text-xs text-stone-400 mt-1">
            Gestión de catálogo Shuar, pedidos, envíos y configuración de plataforma
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-stone-900/90 py-8 px-6 sm:px-10 shadow-2xl rounded-2xl border border-amber-800/40 space-y-6">
          
          {error && (
            <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-700/60 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-300">
                Usuario o Correo Administrador:
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={emailOrUser}
                  onChange={(e) => setEmailOrUser(e.target.value)}
                  placeholder="admin@mihuerto.ec"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none pl-10"
                />
                <UserCheck className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-300">
                Contraseña de Seguridad:
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none pl-10"
                />
                <Key className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-950/50 border border-emerald-500/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer disabled:opacity-50"
            >
              <Lock className="w-4 h-4" />
              <span>{isLoading ? 'Ingresando...' : 'Iniciar Sesión'}</span>
            </button>
          </form>

          {/* Quick Demo Credentials helper */}
          <div className="p-3.5 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2 text-center">
            <p className="text-[11px] text-stone-400">
              🔑 <strong className="text-stone-300">Credenciales por defecto:</strong>
            </p>
            <p className="text-xs font-mono text-amber-300">
              admin@mihuerto.ec / shuar2026
            </p>
            <button
              type="button"
              onClick={setPresetCredentials}
              className="text-[11px] text-emerald-400 hover:underline cursor-pointer font-medium"
            >
              Autocompletar credenciales demo
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};
