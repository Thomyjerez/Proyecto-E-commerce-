import Link from 'next/link';

export default async function Home() {
  try {
    const respuesta = await fetch('http://localhost:5256/api/tiendas/1/catalogo', {
      cache: 'no-store'
    });

    if (!respuesta.ok) {
      return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
          <h1 className="text-2xl text-red-500 font-bold">Error: No se encontró la tienda en la base de datos.</h1>
        </main>
      );
    }

    const catalogoDb = await respuesta.json();
    const productosReales = catalogoDb.productos;

    return (
      <main className="min-h-screen bg-gray-50 p-8 md:p-12">
        <div className="max-w-6xl mx-auto">

          <header className="mb-12 text-center md:text-left border-b border-gray-200 pb-8">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{catalogoDb.nombreTienda}</h1>
            <p className="text-xl text-gray-600">Catalogo de productos</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

            {productosReales.map((producto) => (
              <Link
                href={`/producto/${producto.id}`}
                key={producto.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col group decoration-none"
              >
                <div className="bg-gray-200 h-56 flex items-center justify-center text-gray-500 group-hover:bg-gray-300 transition-colors p-6 text-center text-sm italic">
                  "{producto.descripcion}"
                </div>

                <div className="bg-white h-56 flex items-center justify-center overflow-hidden border-b border-gray-100">
                  {producto.imagenUrl ? (
                    <img src={producto.imagenUrl} alt={producto.nombre} className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <span className="text-gray-400 italic text-sm">Sin imagen</span>
                  )}
                </div>
              </Link>
            ))}

          </div>
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
        <h1 className="text-2xl text-red-500 font-bold">Error de conexión: Revisá que tu API de C# esté encendida.</h1>
      </main>
    );
  }
}