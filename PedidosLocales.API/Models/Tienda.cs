namespace PedidosLocales.API.Models
{
    public class Tienda
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public List<Producto> Productos { get; set; } = new List<Producto>();
    }
}