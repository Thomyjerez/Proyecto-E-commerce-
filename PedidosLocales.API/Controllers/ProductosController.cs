using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PedidosLocales.API.Data;
using PedidosLocales.API.Models;

namespace PedidosLocales.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    
    public class ProductosController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductosController(ApplicationDbContext context)
        {
            _context = context;
        }

        // POST
        [HttpPost]
        public async Task<IActionResult> CrearProducto(Producto producto)
        {
            var tiendaExiste = await _context.Tiendas.AnyAsync(t => t.Id == producto.TiendaId);
            if (!tiendaExiste)
            {
                return BadRequest("La tienda indicada no existe.");
            }

            _context.Productos.Add(producto);
            await _context.SaveChangesAsync();

            return Ok(producto);
        }

        // GET

        [HttpGet]
        public async Task<IActionResult> ObtenerProductos()
        {
            var productos = await _context.Productos.ToListAsync();
            return Ok(productos);
        }
        
        [HttpGet("{id}")]
        public async Task<IActionResult> ObtenerProducto(int id)
        {
            var producto = await _context.Productos.FindAsync(id);

            if (producto == null)
            {
                return NotFound("El producto no existe.");
            }

            return Ok(producto);
        }

        // PUT
        [HttpPut("{id}")]
        public async Task<IActionResult> EditarProducto(int id, Producto productoModificado)
        {
            // Red de seguridad: que el ID de la URL coincida con el ID del cuerpo del JSON
            if (id != productoModificado.Id)
            {
                return BadRequest("El ID del producto no coincide.");
            }

            var tiendaExiste = await _context.Tiendas.AnyAsync(t => t.Id == productoModificado.TiendaId);
            if (!tiendaExiste)
            {
                return BadRequest("La tienda indicada no existe.");
            }

            _context.Entry(productoModificado).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _context.Productos.AnyAsync(p => p.Id == id))
                {
                    return NotFound("El producto ya no existe en la base de datos.");
                }
                throw;
            }

            // PUT 
            return NoContent();
        }

        // DELETE
        [HttpDelete("{id}")]
        public async Task<IActionResult> EliminarProducto(int id)
        {
            var producto = await _context.Productos.FindAsync(id);
            if (producto == null)
            {
                return NotFound("El producto no existe.");
            }

            _context.Productos.Remove(producto);
            await _context.SaveChangesAsync();

            return NoContent(); 
        }
    }
}