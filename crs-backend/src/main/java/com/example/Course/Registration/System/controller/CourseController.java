package com.example.Course.Registration.System.controller;

import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.CourseRegistry;
import com.example.Course.Registration.System.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:3000",
        "http://localhost:5174"
})
public class CourseController {
    @Autowired
    CourseService courseService;

    @GetMapping("/home")
    public String home(){
        return "Home Page!";
    }

    @GetMapping("/courses")
    public List<Course> availableCourse(){
        return courseService.availableCourse();
    }

    // Accept JSON body for registration (recommended)
    public static class EnrollmentRequest {
        public String name;
        public String emailId;
        public String courseName;
        // getters/setters if needed
    }

    @PostMapping("/courses/register")
    public String enrollCourse(@RequestBody EnrollmentRequest req){
        courseService.enrollCourse(req.name, req.emailId, req.courseName);
        return "Congratulations! "+req.name+" Enrollment successful for "+req.courseName;
    }

    // Get currently authenticated username (or null if not logged in)
    @GetMapping("/me")
    public Map<String, Object> me(Principal principal){
        Map<String, Object> map = new HashMap<>();
        if(principal != null){
            map.put("username", principal.getName());
        } else {
            map.put("username", null);
        }
        return map;
    }
}





