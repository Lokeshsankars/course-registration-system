package com.example.Course.Registration.System.service;

import com.example.Course.Registration.System.repository.CourseRegistryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CourseRegistryService {
    @Autowired
    CourseRegistryRepo courseRegistryRepo;

    public void deleteCourseRegistry(int id) {
        if (!courseRegistryRepo.existsById(id)) {
            throw new RuntimeException("Student Not Found!!");
        }
        courseRegistryRepo.deleteById(id);
    }

}
