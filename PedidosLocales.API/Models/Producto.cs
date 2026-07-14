namespace PedidosLocales.API.Models
{
    public class Producto
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Descripcion { get; set; } = string.Empty;
        public decimal Precio { get; set; }
        
        public string? ImagenUrl { get; set; }
        
        public int TiendaId { get; set; }
        
        public Tienda? Tienda { get; set; }
    }
}