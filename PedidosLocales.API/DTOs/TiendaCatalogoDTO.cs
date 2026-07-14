namespace PedidosLocales.API.DTOs
{
    public class TiendaCatalogoDTO
    {
        public string NombreTienda { get; set; } = string.Empty;
        public List<ProductoMenuDTO> Productos { get; set; } = new List<ProductoMenuDTO>();
    }
}