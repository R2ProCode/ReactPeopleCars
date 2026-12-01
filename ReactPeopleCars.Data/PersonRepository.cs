using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.Json;
using Microsoft.EntityFrameworkCore.Update;
using System;
using System.Collections.Generic;
using System.Text;

namespace ReactPeopleCars.Data
{
    public class PersonRepository
    {
        private readonly string _connectionString;
        public PersonRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<Person> GetPeople()
        {
            using var ctx = new ReactPeopleCarsDataContext(_connectionString);
            return ctx.People.Include(p => p.Cars).ToList();
        }

        public void Add(Person person)
        {
            using var ctx = new ReactPeopleCarsDataContext(_connectionString);
            ctx.People.Add(person);
            
            ctx.SaveChanges();
        }

        public void AddCarForPerson(Car car)
        {
            using var ctx = new ReactPeopleCarsDataContext(_connectionString);
            ctx.Cars.Add(car);
            ctx.SaveChanges();
        }

        public Person GetPerson(int id)
        {
            using var ctx = new ReactPeopleCarsDataContext(_connectionString);
            return ctx.People.FirstOrDefault(p => p.Id == id);
        }
    }
}
