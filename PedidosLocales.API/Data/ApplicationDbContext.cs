using Microsoft.EntityFrameworkCore;
using PedidosLocales.API.Models; 

namespace PedidosLocales.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        public DbSet<Tienda> Tiendas { get; set; }
public DbSet<Producto> Productos { get; set; }
    }
}