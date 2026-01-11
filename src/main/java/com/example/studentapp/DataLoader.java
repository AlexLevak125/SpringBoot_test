package com.example.studentapp;

import com.example.studentapp.model.Student;
import com.example.studentapp.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository studentRepository;

    public DataLoader(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public void run(String... args) {
        if (studentRepository.count() == 0) {
            studentRepository.save(new Student("John", "Smith", "john.smith@email.com"));
            studentRepository.save(new Student("Emma", "Johnson", "emma.johnson@email.com"));
            studentRepository.save(new Student("Michael", "Williams", "michael.williams@email.com"));
            studentRepository.save(new Student("Sarah", "Brown", "sarah.brown@email.com"));
            studentRepository.save(new Student("David", "Jones", "david.jones@email.com"));
            studentRepository.save(new Student("Lisa", "Garcia", "lisa.garcia@email.com"));
            studentRepository.save(new Student("James", "Miller", "james.miller@email.com"));
            studentRepository.save(new Student("Jennifer", "Davis", "jennifer.davis@email.com"));
            studentRepository.save(new Student("Robert", "Martinez", "robert.martinez@email.com"));
            studentRepository.save(new Student("Emily", "Anderson", "emily.anderson@email.com"));

            System.out.println("Loaded 10 sample students into the database.");
        }
    }
}
