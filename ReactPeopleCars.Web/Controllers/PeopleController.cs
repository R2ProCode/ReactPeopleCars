using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ReactPeopleCars.Data;

namespace ReactPeopleCars.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeopleController : ControllerBase
    {
        private readonly string _connectionString;
        public PeopleController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [Route("getpeople")]
        [HttpGet]
        public List<Person> GetPeople()
        {
            //Thread.Sleep(1000);
            var repo = new PersonRepository(_connectionString);
            return repo.GetPeople();
        }

        [Route("add")]
        [HttpPost]
        public void Add(Person person)
        {
            var repo = new PersonRepository(_connectionString);
            repo.Add(person);
        }

        [Route("getperson")]
        [HttpGet]
        public Person GetPerson(int id)
        {
            var repo = new PersonRepository(_connectionString);
            return repo.GetPerson(id);
        }

        [Route("addcar")]
        [HttpPost]
        public void AddCar(Car car)
        {
            var repo = new PersonRepository(_connectionString);
            repo.AddCarForPerson(car);
        }
    }
}
