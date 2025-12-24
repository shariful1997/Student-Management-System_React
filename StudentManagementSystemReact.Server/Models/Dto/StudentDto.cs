namespace StudentManagementSystemReact.Server.Models.Dto
{
    public class StudentDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public DateTime AdmissionDate { get; set; }
        public bool IsActive { get; set; }
        public string? ImageUrl { get; set; }
        public decimal RegistrationFee { get; set; }
        public IFormFile? image { get; set; }

        public string SubjectsJson { get; set; }
    }
    public class SubjectDTO
    {
        public string Course { get; set; }
        public decimal Credit { get; set; }
    }
}
