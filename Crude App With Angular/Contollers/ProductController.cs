using Crude_App_With_Angular.Model;
using Crude_App_With_Angular.Respository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Runtime.CompilerServices;

namespace Crude_App_With_Angular.Contollers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly ProductRepository prodt;

        public ProductController(ProductRepository productRepository)
        {
            prodt = productRepository;
        }

        [HttpGet]
        public async Task<ActionResult> ProductList()
        {
            var allproduct = await prodt.getAllProduct();
            return Ok(allproduct);
        }

        [HttpPost]
        public async Task<ActionResult> AddProduct(Product vm)
        {
            await prodt.SaveProduct(vm);
            return Ok(vm);
        }
        [HttpPut("{id}")]
        public async Task<ActionResult> updateProduct(int id, [FromForm] Product vm)
        {
            await prodt.updateProduct(id, vm);
            return Ok(vm);
        }
        [HttpDelete("{id}")]
        public async Task<ActionResult> deleteProduct(int id)
        {
            await prodt.deleteProduct(id);
            return Ok();
        }
        
    }
}
