package com.example.Course.Registration.System.service;


import com.example.Course.Registration.System.model.Users;
import com.example.Course.Registration.System.repository.UserDetailsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    UserDetailsRepo repo;

    @Autowired
    BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);


    public void addUser(Users user){
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        //default role if not set
        if(user.getRole()==null) user.setRole("USER");

        repo.save(user);
    }

    public List<Users> getAllUsers(){
        return repo.findAll();
    }

}
