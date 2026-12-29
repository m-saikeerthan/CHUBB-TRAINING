using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ProductAPI.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    Category = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false),
                    Thumbnail = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Category", "Description", "Price", "Stock", "Thumbnail", "Title" },
                values: new object[,]
                {
                    { 1, "smartphones", "Titanium frame smartphone with advanced camera system.", 999.99m, 18, "https://cdn.dummyjson.com/products/images/smartphones/iPhone%2015%20Pro/thumbnail.png", "iPhone 15 Pro" },
                    { 2, "smartphones", "Flagship Android phone with AMOLED display.", 849.99m, 25, "https://cdn.dummyjson.com/products/images/smartphones/Samsung%20Galaxy%20S24/thumbnail.png", "Samsung Galaxy S24" },
                    { 3, "smartphones", "Clean Android experience with computational photography.", 799.99m, 14, "https://cdn.dummyjson.com/products/images/smartphones/Google%20Pixel%209/thumbnail.png", "Pixel 9" },
                    { 4, "laptops", "Portable workstation laptop for development and media.", 1899.00m, 9, "https://cdn.dummyjson.com/products/images/laptops/MacBook%20Pro%2014/thumbnail.png", "MacBook Pro 14" },
                    { 5, "laptops", "Lightweight ultrabook with long battery life.", 1099.00m, 16, "https://cdn.dummyjson.com/products/images/laptops/Asus%20Zenbook%20Pro%20Dual%20Screen%20UX582/thumbnail.png", "ASUS Zenbook 14" },
                    { 6, "laptops", "Business laptop with spill-resistant keyboard.", 1499.00m, 11, "https://cdn.dummyjson.com/products/images/laptops/Lenovo%20Yoga%20920/thumbnail.png", "Lenovo ThinkPad X1" },
                    { 7, "sports-accessories", "Protective cricket helmet with steel grill.", 44.99m, 12, "https://cdn.dummyjson.com/products/images/sports-accessories/Cricket%20Helmet/thumbnail.png", "Cricket Helmet" },
                    { 8, "sports-accessories", "Graphite frame racket for balanced control.", 89.50m, 20, "https://cdn.dummyjson.com/products/images/sports-accessories/Tennis%20Racket/thumbnail.png", "Tennis Racket" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Products");
        }
    }
}
