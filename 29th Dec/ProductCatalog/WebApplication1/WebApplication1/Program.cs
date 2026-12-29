using Microsoft.EntityFrameworkCore;
using ProductAPI.Data;

var builder = WebApplication.CreateBuilder(args);

const string AngularCorsPolicy = "AllowAngularDev";

builder.Services.AddDbContext<ProductAPIContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("ProductAPIContext")
        ?? throw new InvalidOperationException("Connection string 'ProductAPIContext' not found.")));

builder.Services.AddCors(options =>
{
    options.AddPolicy(AngularCorsPolicy, policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddControllers();
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors(AngularCorsPolicy);
app.UseAuthorization();
app.MapControllers();

app.Run();