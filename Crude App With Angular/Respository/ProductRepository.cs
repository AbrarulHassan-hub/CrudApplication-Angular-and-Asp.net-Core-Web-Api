using Crude_App_With_Angular.Data;
using Crude_App_With_Angular.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Runtime.CompilerServices;

namespace Crude_App_With_Angular.Respository
{
    public class ProductRepository
    {
        private readonly AppDbContext db;
        public ProductRepository(AppDbContext dbContext)
        {
            this.db = dbContext;
        }
        public async Task<List<Product>> getAllProduct()
        {
            return await db.Products.ToListAsync();
        }
        public async Task SaveProduct(Product vm)
        {
            await db.Products.AddAsync(vm);
            await db.SaveChangesAsync();
        }
        public async Task updateProduct(int id, Product obj)
        {
            var product = await db.Products.FindAsync(id);
            if(product == null)
            {
                throw new Exception("Product not found");
            }
            else
            {
                product.ProductName = obj.ProductName;
                product.Price = obj.Price;
                product.Description = obj.Description;
                product.Rating = obj.Rating;
                product.Status = obj.Status;
                await db.SaveChangesAsync();

            }
        }
        public async Task deleteProduct(int id)
        {
            var product = await db.Products.FindAsync(id);
            if(product == null)
            {
                throw new Exception("Product Not Found");
            }
            else
            {
                db.Products.Remove(product);
                await db.SaveChangesAsync();
            }
        }
    }
}
