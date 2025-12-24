import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudent, updateStudent } from '../api/studentService';
import type { Student, Subject } from '../Models/Student';
import { buildImageUrl } from '../helpers/buildUrl';

export default function Edit() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [student, setStudent] = useState<Student | null>(null);
    const [newSubject, setNewSubject] = useState<Subject>({ course: '', credit: 0 });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        (async () => {
            try {
                const data = await getStudent(Number(id));
                setStudent(data);
                setPreviewImageUrl(buildImageUrl(data.imageUrl) ?? null);
            } catch (err) {
                console.error(err);
                alert('Error fetching student');
            }
        })();
    }, [id]);

    const handleStudentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!student) return;
        const { name, value, type, checked } = e.target as HTMLInputElement;
        const val = type === 'checkbox' ? checked : (type === 'number' ? Number(value) : value);
        setStudent({ ...student, [name]: val } as Student);
    };

    const addSubject = () => {
        if (!newSubject.course || !newSubject.credit) { alert('Please enter Subject'); return; }
        setStudent(prev => prev ? ({ ...prev, subjects: [...prev.subjects, newSubject] }) : prev);
        setNewSubject({ course: '', credit: 0 });
    };

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setImageFile(file);
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => setPreviewImageUrl(ev.target?.result as string);
            reader.readAsDataURL(file);
        } else {
            setPreviewImageUrl(student?.imageUrl ?? null);
        }
    };

    const delSubject = (index: number) => {
        if (!student) return;
        const subjects = student.subjects.filter((_, i) => i !== index);
        setStudent({ ...student, subjects });
    };

    const update = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!student) return;
        if (!student.name || student.subjects.some(a => !a.course || !a.credit)) {
            alert('Please fill required fields');
            return;
        }
        const fd = new FormData();
        fd.append('Name', student.name);
        fd.append('AdmissionDate', student.admissionDate);
        fd.append('RegistrationFee', String(student.registrationFee));
        fd.append('IsActive', String(student.isActive));
        fd.append('SubjectsJson', JSON.stringify(student.subjects));
        if (imageFile) fd.append('image', imageFile);

        try {
            await updateStudent(Number(id), fd);
            navigate('/List');
        } catch (err) {
            console.error(err);
            //alert('Error updating student');
        }
    };

    if (!student) return <div>Loading...</div>;

    return (
        <div className="card p-4">
            <h3 className="mb-3">Edit Student</h3>
            <form onSubmit={update}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label>Name</label>
                            <input name="name" className="form-control" value={student.name} onChange={handleStudentChange} />
                        </div>
                        <div className="mb-3">
                            <label>Admission Date</label>
                            <input name="admissionDate" type="date" className="form-control" value={student.admissionDate?.split('T')[0] ?? ''} onChange={handleStudentChange} />
                        </div>
                        <div className="mb-3">
                            <label>Registration Fee</label>
                            <input name="registrationFee" type="number" className="form-control" value={student.registrationFee} onChange={handleStudentChange} />
                        </div>
                        <div className="form-check mb-3">
                            <input name="isActive" type="checkbox" className="form-check-input" checked={student.isActive} onChange={handleStudentChange} id="isActive" />
                            <label className="form-check-label" htmlFor="isActive">Active?</label>
                        </div>
                        <div className="mb-3">
                            {previewImageUrl && <img src={previewImageUrl} alt="preview" style={{ width: 120 }} className="mb-2" />}
                            <input className="form-control" type="file" onChange={handleUpload} />
                        </div>
                        <div>
                            <button type="submit" className="btn btn-primary"  >Update</button>

                            <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate('/List')}> Back </button>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <h5>Subjects</h5>
                        <div className="mb-2">
                            <input className="form-control mb-2" placeholder="Course" value={newSubject.course} onChange={e => setNewSubject({ ...newSubject, course: e.target.value })} />
                            <input className="form-control mb-2" placeholder="Credit" value={newSubject.credit} onChange={e => setNewSubject({ ...newSubject, credit: Number(e.target.value) })} />
                            <button type="button" className="btn btn-secondary" onClick={addSubject}>Add Subject</button>
                        </div>

                        {student.subjects.length > 0 ? (
                            <table className="table table-sm mt-3">
                                <thead><tr><th>#</th><th>Course</th><th>Credit</th><th>Action</th></tr></thead>
                                <tbody>
                                    {student.subjects.map((a, i) => (
                                        <tr key={i}>
                                            <td>{i + 1}</td><td>{a.course}</td><td>{a.credit}</td>
                                            <td><button type="button" className="btn btn-danger btn-sm" onClick={() => delSubject(i)}>Delete</button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : <p className="text-muted">No Subjects</p>}
                    </div>
                </div>
            </form>
        </div>
    );
}
