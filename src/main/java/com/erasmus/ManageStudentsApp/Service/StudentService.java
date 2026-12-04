package com.erasmus.ManageStudentsApp.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.erasmus.ManageStudentsApp.Model.Student;
import com.erasmus.ManageStudentsApp.Repository.StudentRepo;

@Service 
public class StudentService {

    @Autowired
    private StudentRepo studentRepo;


    public StudentService(StudentRepo studentRepo) {
        this.studentRepo = studentRepo;
    }

    public Student addStudent(Student student) {
        return studentRepo.save(student);
    }

    public Student getStudentById(Long id) {
        return studentRepo.findById(id).orElse(null);
    }

    public List<Student> getAllStudents() {
        return (List<Student>) studentRepo.findAll();
    }

    public Student updateStudent(Long id, Student updatedStudent) {
        Student existingStudent = studentRepo.findById(id).orElse(null);
        if (existingStudent != null) {
            existingStudent.setName(updatedStudent.getName());
            existingStudent.setEmail(updatedStudent.getEmail());
            existingStudent.setPhoneNumber(updatedStudent.getPhoneNumber());
            existingStudent.setCourse(updatedStudent.getCourse());
            return studentRepo.save(existingStudent);
        }
        return null;
    }

    public void deleteStudent(Long id) {
        studentRepo.deleteById(id);
    }


    
    
}
