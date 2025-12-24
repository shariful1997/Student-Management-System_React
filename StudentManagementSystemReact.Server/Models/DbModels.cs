using Microsoft.EntityFrameworkCore;

namespace StudentManagementSystemReact.Server.Models
{
    public class Subject
    {
        public int Id { get; set; }
        public string Course { get; set; }
        public decimal Credit { get; set; }
        public int StudentId { get; set; }
    }
    public class Student
    {
        public int Id { get; set; }

        public string Name { get; set; }
        public DateTime AdmissionDate { get; set; } = DateTime.Now;
        public bool IsActive { get; set; }
        public decimal RegistrationFee { get; set; }
        public string? ImageUrl { get; set; }
        public List<Subject> Subjects { get; set; } = new List<Subject>();
    }

    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions options) : base(options)
        {
        }
        public DbSet<Student> Students { get; set; }
        public DbSet<Subject> Subjects { get; set; }
    }
}
