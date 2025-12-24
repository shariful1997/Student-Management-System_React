import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createStudent } from '../api/studentService';
import type { Subject } from '../Models/Student';
//import type { Address } from '../types';

export default function Create() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [admissionDate, setAdmissionDate] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [registrationFee, setRegistrationFee] = useState<number | ''>('');
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [newSubject, setNewSubject] = useState<Subject>({ course: '', credit: 0});
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const addSubjects = () => {
        if (!newSubject.course || !newSubject.credit) {
            alert('Please fill out subject fields.');
            return;
        }
        setSubjects(prev => [...prev, newSubject]);
        setNewSubject({ course: '', credit: 0 });
    };

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setImageFile(file);
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImagePreview(String(reader.result));
            reader.readAsDataURL(file);
        } else {
            setImagePreview(null);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || subjects.some(a => !a.course || !a.credit)) {
            alert('Please fill out all required fields.');
            return;
        }
        const fd = new FormData();
        fd.append('Name', name);
        fd.append('AdmissionDate', admissionDate || new Date().toISOString());
        fd.append('RegistrationFee', String(registrationFee || 0));
        fd.append('IsActive', String(isActive));
        fd.append('SubjectsJson', JSON.stringify(subjects));
        if (imageFile) fd.append('image', imageFile);

        try {
            await createStudent(fd);
            alert('Record added successfully');
            navigate('/List');
        } catch (err) {
            console.error(err);
            alert('Error occurred while creating the record.');
        }
    };

    const delSubject = (index: number) => setSubjects(prev => prev.filter((_, i) => i !== index));

    return (
        <div className="card p-4">
            <h3 className="mb-3">Add Student</h3>
            <form onSubmit={handleCreate}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input value={name} onChange={e => setName(e.target.value)} className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Admission Date</label>
                            <input type="date" value={admissionDate} onChange={e => setAdmissionDate(e.target.value)} className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Registration Fee</label>
                            <input type="number" value={registrationFee} onChange={e => setRegistrationFee(e.target.value === '' ? '' : Number(e.target.value))} className="form-control" />
                        </div>
                        <div className="form-check mb-3">
                            <input className="form-check-input" type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} id="isActive" />
                            <label className="form-check-label" htmlFor="isActive">Active?</label>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Upload Image</label>
                            {imagePreview && <div className="mb-2"><img src={imagePreview} alt="preview" style={{ width: 120 }} /></div>}
                            <input className="form-control" type="file" accept="image/*" onChange={handleUpload} />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <h5>Subjects</h5>
                        <div className="mb-2">
                            <input className="form-control mb-2" placeholder="Course" value={newSubject.course} onChange={e => setNewSubject({ ...newSubject, course: e.target.value })} />
                            <input className="form-control mb-2" placeholder="Credit" value={newSubject.credit} onChange={e => setNewSubject({ ...newSubject, credit: Number(e.target.value) })} />
                            <button className="btn btn-secondary" type="button" onClick={addSubjects}>Add Subject</button>
                        </div>

                        {subjects.length > 0 ? (
                            <table className="table table-sm mt-3">
                                <thead><tr><th>#</th><th>Course</th><th>Credit</th><th>Action</th></tr></thead>
                                <tbody>
                                    {subjects.map((a, i) => (
                                        <tr key={i}>
                                            <td>{i + 1}</td>
                                            <td>{a.course}</td>
                                            <td>{a.credit}</td>
                                            <td><button className="btn btn-danger btn-sm" type="button" onClick={() => delSubject(i)}>Delete</button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : <p className="text-muted">No subjects added</p>}
                    </div>
                </div>

                <div className="mt-3">
                    <button className="btn btn-primary" type="submit">Create</button>
                    <button className="btn btn-secondary ms-2" type="button" onClick={() => window.location.href = '/list'}>Back</button>
                </div>
            </form>
        </div>
    );
}
