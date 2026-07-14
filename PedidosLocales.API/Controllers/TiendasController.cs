using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PedidosLocales.API.Data;
using PedidosLocales.API.Models;
using PedidosLocales.API.DTOs;

namespace PedidosLocales.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TiendasController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TiendasController(ApplicationDbContext context)
        {
            _context = context;
        }

      [HttpPost]
        public async Task<IActionResult> CrearTienda(Tienda tienda)
        {
            _context.Tiendas.Add(tienda);
            await _context.SaveChangesAsync();
            
            return Ok(new { id = tienda.Id, nombre = tienda.Nombre });
        }

        [HttpGet("{id}/catalogo")]
        public async Task<IActionResult> ObtenerCatalogo(int id)
        {
            var tienda = await _context.Tiendas
                .Include(t => t.Productos)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (tienda == null) return NotFound("La tienda no existe.");

            var catalogo = new TiendaCatalogoDTO
            {
                NombreTienda = tienda.Nombre,
                Productos = tienda.Productos.Select(p => new ProductoMenuDTO
                {
                    Id = p.Id,
                    Nombre = p.Nombre,
                    Descripcion = p.Descripcion,
                    Precio = p.Precio,
                    ImagenUrl = p.ImagenUrl
                }).ToList()
            };

            return Ok(catalogo);
        }
    }
}