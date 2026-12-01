using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ReactPeopleCars.Data;

namespace ReactPeopleCars.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CarsController : ControllerBase
    {
        private readonly string _connectionString;
        public CarsController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [Route("getcars")]
        [HttpGet]
        public List<Car> GetCars(int id)
        {
            //Thread.Sleep(1000);
            var repo = new CarRepository(_connectionString);
            return repo.GetCars(id);
        }

        [Route("add")]
        [HttpPost]
        public void Add(Car car)
        {
            var repo = new CarRepository(_connectionString);
            repo.Add(car);
        }

        [Route("deletecars")]
        [HttpPost]
        public void DeleteCars(int id)
        {
            var repo = new CarRepository(_connectionString);
            repo.DeleteCarsForPerson(id);
        }
    }
}
