using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PedidosLocales.API.Migrations
{
    /// <inheritdoc />
    public partial class InicialTienda : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Productos_Restaurantes_RestauranteId",
                table: "Productos");

            migrationBuilder.DropTable(
                name: "Restaurantes");

            migrationBuilder.DropColumn(
                name: "Disponible",
                table: "Productos");

            migrationBuilder.RenameColumn(
                name: "RestauranteId",
                table: "Productos",
                newName: "TiendaId");

            migrationBuilder.RenameIndex(
                name: "IX_Productos_RestauranteId",
                table: "Productos",
                newName: "IX_Productos_TiendaId");

            migrationBuilder.CreateTable(
                name: "Tiendas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Nombre = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tiendas", x => x.Id);
                });

            migrationBuilder.AddForeignKey(
                name: "FK_Productos_Tiendas_TiendaId",
                table: "Productos",
                column: "TiendaId",
                principalTable: "Tiendas",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Productos_Tiendas_TiendaId",
                table: "Productos");

            migrationBuilder.DropTable(
                name: "Tiendas");

            migrationBuilder.RenameColumn(
                name: "TiendaId",
                table: "Productos",
                newName: "RestauranteId");

            migrationBuilder.RenameIndex(
                name: "IX_Productos_TiendaId",
                table: "Productos",
                newName: "IX_Productos_RestauranteId");

            migrationBuilder.AddColumn<bool>(
                name: "Disponible",
                table: "Productos",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.CreateTable(
                name: "Restaurantes",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Direccion = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Nombre = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Telefono = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Restaurantes", x => x.Id);
                });

            migrationBuilder.AddForeignKey(
                name: "FK_Productos_Restaurantes_RestauranteId",
                table: "Productos",
                column: "RestauranteId",
                principalTable: "Restaurantes",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
