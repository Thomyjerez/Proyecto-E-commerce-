import Link from 'next/link';

export default async function Home() {
  try {
    const respuesta = await fetch('http://localhost:5256/api/tiendas/1/catalogo', {
      cache: 'no-store' 
    });
    
    if (!respuesta.ok) {
        return (
            <main className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
                <h1 className="text-2xl text-red-400 font-bold">Error: No se encontró la tienda en la base de datos.</h1>
            </main>
        );
    }

    const catalogoDb = await respuesta.json();
    const productosReales = catalogoDb.productos;

    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 selection:bg-emerald-500 selection:text-slate-900">
        <div className="max-w-6xl mx-auto">
          
          {/* encabezado*/}
          <header className="mb-16 text-center md:text-left border-b border-slate-800 pb-10">
            <span className="text-xs font-extrabold tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-3 py-1 rounded-full">
              Catálogo Oficial
            </span>
            <h1 className="text-5xl font-black text-white mt-4 tracking-tight md:text-6xl">
              {catalogoDb.nombreTienda}
            </h1>
            <p className="text-lg text-slate-400 mt-2 font-medium">
              Nutrición deportiva de alta calidad y rendimiento.
            </p>
          </header>

          {/* grilla prod */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {productosReales.map((producto) => (
              <Link 
                href={`/producto/${producto.id}`} 
                key={producto.id} 
                className="group bg-slate-900/40 rounded-2xl border border-slate-800 hover:border-emerald-500/30 shadow-md hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300 overflow-hidden flex flex-col decoration-none"
              >
                
                {/* cont con la imagen*/}
                <div className="relative bg-slate-950/60 aspect-[4/3] w-full flex items-center justify-center overflow-hidden p-6 border-b border-slate-800/80">
                  
                  {/* stock */}
                  <span className="absolute top-4 left-4 z-10 text-[10px] font-black uppercase tracking-wider bg-red-500 text-white px-2.5 py-1 rounded-md shadow-md">
                    ¡Stock Limitado!
                  </span>

                  {producto.imagenUrl ? (
                    <img 
                      src={producto.imagenUrl} 
                      alt={producto.nombre} 
                      className="max-w-full max-h-full object-contain transform group-hover:scale-105 transition-transform duration-500 ease-out" 
                    />
                  ) : (
                    <span className="text-slate-500 italic text-sm font-medium">Sin imagen disponible</span>
                  )}
                </div>

                {/* info del prod */}
                <div className="p-6 flex flex-col flex-grow">
                  
                  {/* categoria*/}
                  <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest mb-1.5">
                    Premium Sport
                  </span>

                  <h2 className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors duration-200 mb-2">
                    {producto.nombre}
                  </h2>
                  
                  <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-2">
                    {producto.descripcion}
                  </p>
                  
                  <div className="mt-auto pt-4 flex justify-between items-center border-t border-slate-800/60">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Precio Online</span>
                      <span className="text-2xl font-black text-white tracking-tight">
                        ${producto.precio.toLocaleString("es-AR")}
                      </span>
                    </div>
                    
                    {/* btn interactivo*/}
                    <span className="text-xs font-bold text-slate-900 bg-emerald-400 group-hover:bg-emerald-300 px-4 py-2.5 rounded-xl transition-all duration-200 transform group-hover:translate-x-1 shadow-md shadow-emerald-400/10">
                      Ver detalle &rarr;
                    </span>
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </div>
      </main>
    );
  } catch (error) {
      return (
          <main className="min-h-screen bg-slate-950 flex items-center justify-center p-8 text-center">
              <div>
                <h1 className="text-2xl text-red-400 font-bold mb-2">Error de conexión</h1>
                <p className="text-slate-400">Asegurate de tener encendido tu backend de C# (dotnet run).</p>
              </div>
          </main>
      );
  }
}