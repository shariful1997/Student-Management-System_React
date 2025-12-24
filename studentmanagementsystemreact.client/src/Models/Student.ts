export interface Student {
    id: number;
    name: string;
    admissionDate: string; 
    isActive: boolean;
    registrationFee: number;
    imageUrl?: string | null;
    subjects: Subject[];
}
export interface Subject {
    id?: number;
    course: string;
    credit: number;
    studentId?: number;
}

