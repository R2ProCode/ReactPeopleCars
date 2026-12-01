using System;
using System.Collections.Generic;
using System.Text;

namespace ReactPeopleCars.Data
{
    public class CarRepository
    {
        private readonly string _connectionString;
        public CarRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public void Add(Car car)
        {
            using var ctx = new ReactPeopleCarsDataContext(_connectionString);
            ctx.Cars.Add(car);
            ctx.SaveChanges();
        }

        public List<Car> GetCars(int id)
        {
            using var ctx = new ReactPeopleCarsDataContext(_connectionString);
            return ctx.Cars.Where(c => c.PersonId == id).ToList();
        }

        public void DeleteCarsForPerson(int id)
        {
            using var ctx = new ReactPeopleCarsDataContext(_connectionString);
            var cars = ctx.Cars.Where(c => c.PersonId == id);
            ctx.Cars.RemoveRange(cars);
            ctx.SaveChanges();
        }
    }
}
