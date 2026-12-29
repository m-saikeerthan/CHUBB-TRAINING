using Microsoft.EntityFrameworkCore;
using ProductAPI.Models;

namespace ProductAPI.Data;

public class ProductAPIContext : DbContext
{
    public ProductAPIContext(DbContextOptions<ProductAPIContext> options)
        : base(options)
    {
    }

    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Product>().HasData(
            new Product
            {
                Id = 1,
                Title = "iPhone 15 Pro",
                Description = "Titanium frame smartphone with advanced camera system.",
                Category = "smartphones",
                Price = 999.99m,
                Stock = 18,
                Thumbnail = "https://cdn.dummyjson.com/products/images/smartphones/iPhone%2015%20Pro/thumbnail.png"
            },
            new Product
            {
                Id = 2,
                Title = "Samsung Galaxy S24",
                Description = "Flagship Android phone with AMOLED display.",
                Category = "smartphones",
                Price = 849.99m,
                Stock = 25,
                Thumbnail = "https://cdn.dummyjson.com/products/images/smartphones/Samsung%20Galaxy%20S24/thumbnail.png"
            },
            new Product
            {
                Id = 3,
                Title = "Pixel 9",
                Description = "Clean Android experience with computational photography.",
                Category = "smartphones",
                Price = 799.99m,
                Stock = 14,
                Thumbnail = "https://cdn.dummyjson.com/products/images/smartphones/Google%20Pixel%209/thumbnail.png"
            },
            new Product
            {
                Id = 4,
                Title = "MacBook Pro 14",
                Description = "Portable workstation laptop for development and media.",
                Category = "laptops",
                Price = 1899.00m,
                Stock = 9,
                Thumbnail = "https://cdn.dummyjson.com/products/images/laptops/MacBook%20Pro%2014/thumbnail.png"
            },
            new Product
            {
                Id = 5,
                Title = "ASUS Zenbook 14",
                Description = "Lightweight ultrabook with long battery life.",
                Category = "laptops",
                Price = 1099.00m,
                Stock = 16,
                Thumbnail = "https://cdn.dummyjson.com/products/images/laptops/Asus%20Zenbook%20Pro%20Dual%20Screen%20UX582/thumbnail.png"
            },
            new Product
            {
                Id = 6,
                Title = "Lenovo ThinkPad X1",
                Description = "Business laptop with spill-resistant keyboard.",
                Category = "laptops",
                Price = 1499.00m,
                Stock = 11,
                Thumbnail = "https://cdn.dummyjson.com/products/images/laptops/Lenovo%20Yoga%20920/thumbnail.png"
            },
            new Product
            {
                Id = 7,
                Title = "Cricket Helmet",
                Description = "Protective cricket helmet with steel grill.",
                Category = "sports-accessories",
                Price = 44.99m,
                Stock = 12,
                Thumbnail = "https://cdn.dummyjson.com/products/images/sports-accessories/Cricket%20Helmet/thumbnail.png"
            },
            new Product
            {
                Id = 8,
                Title = "Tennis Racket",
                Description = "Graphite frame racket for balanced control.",
                Category = "sports-accessories",
                Price = 89.50m,
                Stock = 20,
                Thumbnail = "https://cdn.dummyjson.com/products/images/sports-accessories/Tennis%20Racket/thumbnail.png"
            }
        );
    }
}