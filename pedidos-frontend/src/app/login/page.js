"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPanel() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // credenciales de acceso 
    if (usuario === 'admin' && password === 'admin123') {
      // 1. si los datos son correctos se crea una credencial (cookie) valida por 1 dia
      document.cookie = "adminAuth=true; path=/; max-age=86400";
      
      // 2. redireccion al panel de administración
      router.push('/admin');
    } else {
      // si se equivoca error
      setError(true);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        
        <div className="bg-slate-900 p-8 text-center">
          <h1 className="text-2xl font-black text-white">Acceso Restringido</h1>
          <p className="text-slate-400 text-sm mt-2">Ingresá tus credenciales para administrar la tienda.</p>
        </div>

        <form onSubmit={handleLogin} className="p-8 flex flex-col gap-5">
          
          {error && (
            <div className="bg-red-50 text-red-600 text-sm font-bold p-3 rounded-lg border border-red-100 text-center">
              Usuario o contraseña incorrectos.
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Usuario</label>
            <input 
              type="text" 
              required
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-3 text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none"
              placeholder="Ej: admin"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Contraseña</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-3 text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-500 text-white font-bold py-3 rounded-lg hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30 mt-2"
          >
            Iniciar Sesión
          </button>

          <Link href="/" className="text-center text-sm text-slate-500 hover:text-slate-900 font-medium mt-2 transition-colors decoration-none">
            &larr; Volver a la tienda
          </Link>
          
        </form>
      </div>
    </main>
  );
}