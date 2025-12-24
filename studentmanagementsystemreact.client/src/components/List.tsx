import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudents, deleteStudent } from '../api/studentService';
import { buildImageUrl } from '../helpers/buildUrl';
import type { Student } from '../Models/Student';

export default function List() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    async function load() {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (err) {
            console.error(err);
            alert('Error loading students');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { load(); }, []);

    async function onDelete(id: number, name: string) {
        if (!confirm(`Would you like to delete ${name}?`)) return;
        try {
            await deleteStudent(id);
            await load();
            alert(`${name} deleted successfully`);
        } catch (err) {
            console.error(err);
            alert('Error deleting student');
        }
    }

    if (loading) return <div>Loading...</div>;

    return (
        <>
           <div className="card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Students</h2>
                <Link className="btn btn-primary" to="/List/add">Add Student</Link>
            </div>

            <div className="table-responsive">
                <table className="table table-striped table-bordered align-middle text-center">
                    <thead className="table-secondary">
                        <tr>
                            <th>Sl No</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Admission Date</th>
                            <th>Registration Fee</th>
                            <th>Status</th>
                            <th>Subject</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((s, i) => (
                            <tr key={s.id}>
                                <td>{i + 1}</td>
                                <td>
                                    {s.imageUrl ? (
                                        <img
                                            src={buildImageUrl(s.imageUrl) || undefined}
                                            alt={s.name}
                                            style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: '50%' }}
                                        />
                                    ) : (
                                        <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#eee', display: 'inline-block' }} />
                                    )}
                                </td>
                                <td>{s.name}</td>
                                <td>{s.admissionDate?.split('T')[0]}</td>
                                <td>{s.registrationFee}</td>
                                <td>
                                    <span className={`badge ${s.isActive ? 'bg-success' : 'bg-danger'}`}>{s.isActive ? 'Active' : 'Inactive'}</span>
                                </td>
                                <td style={{ minWidth: 200 }}>
                                    {s.subjects && s.subjects.length > 0 ? (
                                        <table className="table table-sm mb-0">
                                            <thead className="table-secondary"><tr><th>Id</th><th>Course</th><th>Credit</th></tr></thead>
                                            <tbody>
                                                {s.subjects.map((a, idx) => (
                                                    <tr key={idx}><td>{idx+1}</td><td>{a.course}</td><td>{a.credit}</td></tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    ) : <small className="text-muted">No Subject</small>}
                                </td>
                                <td>
                                    <div className="d-flex justify-content-center gap-2">
                                        <Link to={`/List/edit/${s.id}`} className="btn btn-info btn-sm">Edit</Link>
                                        <button className="btn btn-danger btn-sm" onClick={() => onDelete(s.id, s.name)}>Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {students.length === 0 && <tr><td colSpan={8}>No records</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
        </>
    );
}
