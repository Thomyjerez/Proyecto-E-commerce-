"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPanel() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    imagenUrl: ''
  });

  const cerrarSesion = () => {
    document.cookie = "adminAuth=; path=/; max-age=0";
    window.location.href = "/";
  };

  const cargarProductos = async () => {
    try {
      const res = await fetch('http://localhost:5256/api/tiendas/1/catalogo');
      if (res.ok) {
        const data = await res.json();
        setProductos(data.productos);
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const abrirCrear = () => {
    setEditandoId(null);
    setFormData({ nombre: '', descripcion: '', precio: '', imagenUrl: '' });
    setModalAbierto(true);
  };

  const abrirEditar = (prod) => {
    setEditandoId(prod.id);
    setFormData({
      nombre: prod.nombre,
      descripcion: prod.descripcion,
      precio: prod.precio.toString(),
      imagenUrl: prod.imagenUrl || ''
    });
    setModalAbierto(true);
  };

  const guardarProducto = async (e) => {
    e.preventDefault();

    const productoPayload = {
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      precio: parseFloat(formData.precio),
      imagenUrl: formData.imagenUrl || '',
      tiendaId: 1
    };

    try {
      let url = 'http://localhost:5256/api/productos';
      let metodo = 'POST';

      if (editandoId !== null) {
        url = `http://localhost:5256/api/productos/${editandoId}`;
        metodo = 'PUT';
        productoPayload.id = editandoId;
      }

      const res = await fetch(url, {
        method: metodo,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productoPayload)
      });

      if (res.ok) {
        setModalAbierto(false);
        cargarProductos();
      } else {
        alert("Hubo un problema al guardar el producto.");
      }
    } catch (error) {
      alert("Error de conexión con el servidor.");
    }
  };

  // eliminar producto
  const eliminarProducto = async (id) => {
    if (window.confirm("¿Estás seguro de que querés borrar este producto definitivamente?")) {
      try {
        const res = await fetch(`http://localhost:5256/api/productos/${id}`, {
          method: 'DELETE'
        });
        if (res.ok) {
          cargarProductos();
        } else {
          alert("Error al borrar el producto.");
        }
      } catch (error) {
        alert("Error de conexión.");
      }
    }
  };

  if (cargando) {
    return <main className="min-h-screen bg-gray-50 flex items-center justify-center font-bold text-gray-500">Cargando sistema...</main>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-12 relative">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

        {/* cabecera */}
        <div className="bg-gray-900 p-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white">Panel de Administración</h1>
            <p className="text-gray-400 text-sm mt-1">Gestioná tu inventario de suplementos</p>
          </div>
          <div className="flex gap-4">
            <Link href="/" className="bg-gray-800 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors decoration-none">
              Ver Catálogo
            </Link>
            <button 
              onClick={cerrarSesion}
              className="bg-red-600/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 hover:text-white transition-all"
            >
              Cerrar Sesión
            </button>
            <button
              onClick={abrirCrear}
              className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30"
            >
              + Nuevo Producto
            </button>
          </div>
        </div>

        {/* tabla */}
        <div className="overflow-x-auto p-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                <th className="pb-4 font-bold">ID</th>
                <th className="pb-4 font-bold">Nombre del Producto</th>
                <th className="pb-4 font-bold">Precio</th>
                <th className="pb-4 font-bold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {productos.map(prod => (
                <tr key={prod.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="py-4 text-gray-400 font-medium">#{prod.id}</td>
                  <td className="py-4 text-gray-900 font-bold">{prod.nombre}</td>
                  <td className="py-4 text-gray-600 font-medium">${prod.precio.toLocaleString("es-AR")}</td>

                  <td className="py-4 text-right flex justify-end gap-2">
                    <button
                      onClick={() => abrirEditar(prod)}
                      className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-100 font-medium text-sm transition-colors border border-blue-100"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => eliminarProducto(prod.id)}
                      className="bg-red-50 text-red-600 px-3 py-1.5 rounded-md hover:bg-red-100 font-medium text-sm transition-colors border border-red-100"
                    >
                      Borrar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {productos.length === 0 && (
            <div className="text-center py-12 text-gray-400 italic">
              No hay productos en tu base de datos.
            </div>
          )}
        </div>
      </div>

      {/* modal form flotante */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">

            {/* cabecera del modal */}
            <div className="bg-gray-900 p-6 text-white">
              <h2 className="text-xl font-bold">
                {editandoId ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <p className="text-gray-400 text-xs mt-1">Completa los campos para actualizar SQL Server</p>
            </div>

            {/* form */}
            <form onSubmit={guardarProducto} className="p-6 flex flex-col gap-4">

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nombre del Producto</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Glutamina 300g"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Descripción</label>
                <textarea
                  required
                  rows="3"
                  placeholder="Descripción de los beneficios o modo de uso..."
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Precio (ARS)</label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="Ej: 14500"
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                />
              </div>

              {/* btn de accion */}
              <div className="flex gap-3 mt-4 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20"
                >
                  {editandoId ? 'Guardar Cambios' : 'Crear Producto'}
                </button>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Link de la Imagen</label>
                <input
                  type="url"
                  placeholder="https://ejemplo.com/foto.jpg"
                  value={formData.imagenUrl}
                  onChange={(e) => setFormData({ ...formData, imagenUrl: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                />
              </div>

            </form>

          </div>
        </div>
      )}
    </main>
  );
}