import type { Student } from "../Models/Student";

const API_BASE = 'http://localhost:5174';

async function handleResponse(res: Response) {
    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(text || res.statusText);
    }
    return res.status !== 204 ? res.json() : undefined;
}

export async function getStudents(): Promise<Student[]> {
    const res = await fetch(`${API_BASE}/api/Students`);
    return handleResponse(res);
}

export async function getStudent(id: number): Promise<Student> {
    const res = await fetch(`${API_BASE}/api/Students/${id}`);
    return handleResponse(res);
}

export async function createStudent(formData: FormData): Promise<Student> {
    const res = await fetch(`${API_BASE}/api/Students`, { method: 'POST', body: formData });
    return handleResponse(res);
}

export async function updateStudent(id: number, formData: FormData) {
    const res = await fetch(`${API_BASE}/api/Students/${id}`, { method: 'PUT', body: formData });
    console.log(res);
}

export async function deleteStudent(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/api/Students/${id}`, { method: 'DELETE' });
    return handleResponse(res);
}
