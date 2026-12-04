package com.erasmus.ManageStudentsApp.Repository;

import org.springframework.stereotype.Controller;
import org.springframework.stereotype.Repository;

import com.erasmus.ManageStudentsApp.Model.Student;

import org.springframework.data.jpa.repository.JpaRepository;

@Repository 
public interface StudentRepo extends JpaRepository<Student, Long> {



    
}
