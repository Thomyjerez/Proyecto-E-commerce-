import Link from 'next/link';

export default async function DetalleProducto({ params }) {
  const { id } = await params;

  const respuesta = await fetch(`http://localhost:5256/api/productos/${id}`, {
    cache: 'no-store'
  });

  if (!respuesta.ok) {
    return (
      <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-red-400 mb-4">Producto no encontrado</h1>
        <Link href="/" className="text-emerald-400 hover:text-emerald-300 font-medium underline">
          Volver al catálogo
        </Link>
      </main>
    );
  }

  const producto = await respuesta.json();

  const numeroWhatsApp = "549381XXXXXXX"; // Reemplazá con tu número real
  const mensajeBase = `¡Hola! Vengo de la web Suplementos Tucumán Pro. Me interesa reservar este producto:\n\n- *${producto.nombre}*\n- Precio: $${producto.precio.toLocaleString("es-AR")}\n\n¿Tienen stock disponible?`;
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeBase)}`;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-12 px-4 gap-8 selection:bg-emerald-500 selection:text-slate-900">
      
      {/* btn moderno*/}
      <div className="max-w-4xl w-full">
        <Link 
          href="/" 
          className="text-slate-400 hover:text-emerald-400 font-bold flex items-center gap-2 transition-colors duration-200 group decoration-none"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform">&larr;</span> 
          Volver al catálogo
        </Link>
      </div>

      {/* tarjeta */}
      <div className="bg-slate-900/40 rounded-3xl border border-slate-800 max-w-4xl w-full overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-emerald-950/20">
        
        <div className="md:w-1/2 bg-slate-950/60 h-96 md:h-auto flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-800 p-8 relative">
          
          <span className="absolute top-6 left-6 text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20">
            Original Garantizado
          </span>

          {producto.imagenUrl ? (
            <img 
              src={producto.imagenUrl} 
              alt={producto.nombre} 
              className="max-w-full max-h-full object-contain drop-shadow-[0_10px_20px_rgba(16,185,129,0.1)]" 
            />
          ) : (
            <span className="text-slate-500 italic text-sm font-medium">Sin imagen</span>
          )}
        </div>
        
        {/* info del prod */}
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          
          <span className="text-xs text-red-500 font-extrabold uppercase tracking-widest bg-red-500/10 w-fit px-2.5 py-1 rounded-md mb-4 border border-red-500/20">
            Stock Limitado
          </span>
          
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4 leading-tight">
            {producto.nombre}
          </h1>
          
          <p className="text-slate-400 mb-8 leading-relaxed text-base font-medium">
            {producto.descripcion}
          </p>
          
          <div className="border-t border-slate-800/80 pt-6 mb-8">
            <span className="text-xs uppercase font-bold text-slate-500 tracking-wider block mb-1">Precio Final</span>
            <div className="text-4xl font-black text-white tracking-tight">
              ${producto.precio.toLocaleString("es-AR")}
            </div>
          </div>
          
          {/* btn de whatsapp */}
          <a 
            href={urlWhatsApp} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full bg-emerald-500 text-slate-950 font-extrabold py-4 rounded-xl hover:bg-emerald-400 transition-all duration-200 shadow-lg shadow-emerald-500/20 active:scale-98 text-lg flex justify-center items-center gap-3 text-center decoration-none"
          >
             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            Consultar por WhatsApp
          </a>
        </div>
      </div>

    </main>
  );
}