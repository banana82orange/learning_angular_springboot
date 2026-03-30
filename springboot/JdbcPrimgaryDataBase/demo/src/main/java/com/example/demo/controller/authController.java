package com.example.demo.controller;

import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.userDTO;
import com.example.demo.domain.userDomain;
import com.example.demo.service.authService;
import jakarta.validation.Valid;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/auth")
public class authController {

    @Autowired
    private authService authService;

    @PostMapping("/login")
    public String login(@Valid @RequestBody userDTO request) {
        authService.login(request);
        return "<h1>login success</h1>";

    }

    // create user
    @PostMapping("/register")
    public userDomain saveUser(@Valid @RequestBody userDTO request) {
        return authService.saveUser(request);
    }

    // get all user
    @GetMapping("/users")
    public List<userDomain> users() {
        return authService.findAll();
    }

    // delete user by id
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {

        authService.deleteUser(id);
        return "<h1>delete</p>";
    }
}
