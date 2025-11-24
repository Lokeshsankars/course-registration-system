package com.example.Course.Registration.System.service;

import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.CourseRegistry;
import com.example.Course.Registration.System.repository.CourseRegistryRepo;
import com.example.Course.Registration.System.repository.CourseRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {
    @Autowired
    CourseRepo courseRepo;
    @Autowired
    CourseRegistryRepo courseRegistryRepo;

    public List<Course> availableCourse() {
       return courseRepo.findAll();
    }

    public List<CourseRegistry> enrolledStudents() {
        return courseRegistryRepo.findAll();
    }

    public void enrollCourse(String name, String emailId, String courseName) {
        CourseRegistry courseRegistry = new CourseRegistry(name,emailId,courseName);
        courseRegistryRepo.save(courseRegistry);
    }

    public void addCourse(String courseName,String trainer,int duration){
        Course course = new Course(courseName,trainer,duration);
        courseRepo.save(course);
    }

    public void updateCourse(Long id, String courseName, String trainer, int duration) {
        Course course = courseRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        course.setCourseName(courseName);
        course.setTrainer(trainer);
        course.setDurationInWeeks(duration);

        courseRepo.save(course);
    }

    public void deleteCourse(Long id) {
        if (!courseRepo.existsById(id)) {
            throw new RuntimeException("Course not found");
        }
        courseRepo.deleteById(id);
    }



}
