import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        { id: 1, name: 'John Doe', age: 20 },
        { id: 2, name: 'Jane Smith', age: 22 },
    ]
    getAllStudents() {
        return this.students;
    }
    getStudentById(id: number) {
        const student = this.students.find(student => student.id === id);
        if(!student) {
            throw new NotFoundException('Student not found');
        }
        return student;
    }
    // POST
    createStudent(student: { name: string, age: number }) {
        const newStudent = { id: this.students.length + 1, ...student };
        this.students.push(newStudent);
        return newStudent;
    }
    // PUT
    updateStudent(id: number, student: { name: string, age: number }) {
        const index = this.students.findIndex(s => s.id === id);
        if (index === -1) {
            throw new NotFoundException('Student not found');
        }
        this.students[index] = {id, ...student };
        return this.students[index];
    }
    // PATCH
    patchStudent(id: number, student: Partial<{ name: string, age: number }>) {
        const stud = this.getStudentById(id);
        Object.assign(stud, student);
        return stud;
    }
    // delete
    deleteStudent(id: number) {
        const index = this.students.findIndex(s => s.id === id);
        if (index !== -1) {
            const deletedStudent = this.students.splice(index, 1);
            return deletedStudent[0];
        }        throw new NotFoundException('Student not found');
    }
}
