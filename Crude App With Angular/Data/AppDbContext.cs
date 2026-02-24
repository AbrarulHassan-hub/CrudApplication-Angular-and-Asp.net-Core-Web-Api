using Crude_App_With_Angular.Model;
using Microsoft.EntityFrameworkCore;

namespace Crude_App_With_Angular.Data
{
    public class AppDbContext:DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {

        }
        public DbSet<Product> Products { get; set; }
    }
}
