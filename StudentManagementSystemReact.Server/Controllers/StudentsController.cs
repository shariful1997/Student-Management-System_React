using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using StudentManagementSystemReact.Server.Models;
using StudentManagementSystemReact.Server.Models.Dto;

namespace StudentManagementSystemReact.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IWebHostEnvironment _webHostEnvironment;

        public StudentsController(AppDbContext db, IWebHostEnvironment webHostEnvironment)
        {
            _db = db;
            _webHostEnvironment = webHostEnvironment;
        }

        [HttpGet]
        public async Task<ActionResult<List<Student>>> Get()
        {
            return await _db.Students.Include(pc => pc.Subjects).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Student>> Get(int id)
        {
            var student = await _db.Students.Include(x => x.Subjects).FirstOrDefaultAsync(x => x.Id == id);
            if (student == null)
            {
                return NotFound();
            }
            return student;
        }

        [HttpPost]
        public async Task<ActionResult<StudentDto>> Post([FromForm] StudentDto student)
        {
            if (student.image != null)
            {
                try
                {
                    string uploadsFolder = Path.Combine(_webHostEnvironment.WebRootPath, "uploads");

                    if (!Directory.Exists(uploadsFolder))
                    {
                        Directory.CreateDirectory(uploadsFolder);
                    }

                    string uniqueFileName = Guid.NewGuid().ToString() + "_" + Path.GetFileName(student.image.FileName);
                    string filePath = Path.Combine(uploadsFolder, uniqueFileName);

                    using (var fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await student.image.CopyToAsync(fileStream);
                    }

                    student.ImageUrl = $"/uploads/{uniqueFileName}";
                }
                catch (Exception ex)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, new { message = "Error uploading image", error = ex.Message });
                }
            }

            List<SubjectDTO> subjects = new List<SubjectDTO>();
            if (!string.IsNullOrWhiteSpace(student.SubjectsJson))
            {
                subjects = JsonConvert.DeserializeObject<List<SubjectDTO>>(student.SubjectsJson);
            }

            var addStu = new Student
            {
                Name = student.Name,
                AdmissionDate = student.AdmissionDate,
                IsActive = student.IsActive,
                RegistrationFee = student.RegistrationFee,
                ImageUrl = student.ImageUrl
            };

            _db.Students.Add(addStu);
            await _db.SaveChangesAsync();

            var newStu = _db.Students.FirstOrDefault(x => x.ImageUrl == student.ImageUrl);

            addStu.Subjects = subjects.Select(a => new Subject
            {
                Course = a.Course,
                Credit = a.Credit,
                StudentId = newStu.Id
            }).ToList();

            await _db.SaveChangesAsync();

            return Ok(addStu);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Put(int id, [FromForm] StudentDto studentDto)
        {


            var existingStudent = await _db.Students.Include(s => s.Subjects)
                                                     .FirstOrDefaultAsync(s => s.Id == id);
            if (existingStudent == null)
            {
                return NotFound("Student not found.");
            }


            existingStudent.Name = studentDto.Name;
            existingStudent.AdmissionDate = studentDto.AdmissionDate;
            existingStudent.RegistrationFee = studentDto.RegistrationFee;
            existingStudent.IsActive = studentDto.IsActive;


            if (studentDto.image != null)
            {
                try
                {
                    string uploadsFolder = Path.Combine(_webHostEnvironment.WebRootPath, "uploads");
                    if (!Directory.Exists(uploadsFolder))
                    {
                        Directory.CreateDirectory(uploadsFolder);
                    }


                    string uniqueFileName = Guid.NewGuid().ToString() + "_" + Path.GetFileName(studentDto.image.FileName);
                    string filePath = Path.Combine(uploadsFolder, uniqueFileName);

                    using (var fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await studentDto.image.CopyToAsync(fileStream);
                    }


                    existingStudent.ImageUrl = $"/uploads/{uniqueFileName}";
                }
                catch (Exception ex)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, new { message = "Error uploading image", error = ex.Message });
                }
            }


            List<Subject> subjects = new List<Subject>();
            if (!string.IsNullOrWhiteSpace(studentDto.SubjectsJson))
            {
                subjects = JsonConvert.DeserializeObject<List<Subject>>(studentDto.SubjectsJson);
            }


            var subjectsIds = subjects.Select(a => a.Id).ToList();


            foreach (var subject in subjects)
            {
                if (subject.Id != 0)
                {

                    var existingSubject = existingStudent.Subjects.FirstOrDefault(a => a.Id == subject.Id);
                    if (existingSubject != null)
                    {
                        existingSubject.Course = subject.Course;
                        existingSubject.Credit = subject.Credit;
                    }
                }
                else
                {

                    var newSubjet = new Subject
                    {
                        Course = subject.Course,
                        Credit = subject.Credit,
                        StudentId = existingStudent.Id
                    };
                    _db.Subjects.Add(newSubjet);
                }
            }


            var subjectsToDelete = existingStudent.Subjects.Where(a => !subjectsIds.Contains(a.Id)).ToList();
            _db.RemoveRange(subjectsToDelete);

            await _db.SaveChangesAsync();

            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var student = await _db.Students.Include(s => s.Subjects).FirstOrDefaultAsync(s => s.Id == id);
            if (student == null)
            {
                return NotFound();
            }
            _db.Subjects.RemoveRange(student.Subjects);
            _db.Students.Remove(student);
            await _db.SaveChangesAsync();
            return NoContent();
        }

    }
}
