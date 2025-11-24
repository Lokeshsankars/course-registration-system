package com.example.Course.Registration.System.controller;

import com.example.Course.Registration.System.model.CourseRegistry;
import com.example.Course.Registration.System.model.Users;
import com.example.Course.Registration.System.service.CourseRegistryService;
import com.example.Course.Registration.System.service.CourseService;
import com.example.Course.Registration.System.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:3000",
        "http://localhost:5174"
})
public class AdminController {

    @Autowired
    CourseService courseService;
    @Autowired
    UserService service;
    @Autowired
    CourseRegistryService courseRegistryService;


    @GetMapping
    public String adminLogin() {
        return "Logged In Successfully!!";
    }

    @GetMapping("/course-enrolled")
    public List<CourseRegistry> enrolledStudents() {
        return courseService.enrolledStudents();
    }

    @GetMapping("/users")
    public List<Users> allUsers() {
        return service.getAllUsers();
    }

    @PostMapping("/add-user")
    public void addUser(@RequestBody Users user) {
        service.addUser(user);
    }

    @PostMapping("/add-courses-trainer")
    public String addCourse(
            @RequestParam("courseName") String courseName,
            @RequestParam("trainer") String trainer,
            @RequestParam("durationInWeeks") int duration) {

        courseService.addCourse(courseName, trainer, duration);
        return "The " + courseName + " course was added successfully.";
    }

    @PutMapping("/update-course/{courseId}")
    public String updateCourse(@PathVariable Long courseId,
                               @RequestParam("courseName") String courseName,
                               @RequestParam("trainer") String trainer,
                               @RequestParam("durationInWeeks") int duration) {

        courseService.updateCourse(courseId, courseName, trainer, duration);
        return "Course with ID " + courseId + " updated successfully.";
    }

    @DeleteMapping("/delete-course/{courseId}")
    public String deleteCourse(@PathVariable Long courseId) {
        courseService.deleteCourse(courseId);
        return "Course with ID " + courseId + " deleted successfully.";
    }

    @DeleteMapping("/delete-student/{id}")
    public String deleteCourseRegistry(@PathVariable Integer id) {
        courseRegistryService.deleteCourseRegistry(id);
        return "Course registry with Id " + id + " deleted successfully.";
    }
}

