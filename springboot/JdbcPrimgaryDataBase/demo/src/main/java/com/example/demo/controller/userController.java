package com.example.demo.controller;

import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.userDTO;
import com.example.demo.domain.userDomain;
import com.example.demo.service.userService;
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
@RequestMapping("/api/user")
public class userController {
    @Autowired
    private userService userService;

    @PostMapping("")
    public String createUser(@Valid @RequestBody userDTO request) {
        this.userService.addUser(request);
        return "User created successfully";
    }

    @GetMapping("")
    public List<userDomain> getUserProfile() {
        return this.userService.getAllUser();
    }

    @GetMapping("/{id}")
    public userDomain getUserById(@PathVariable Long id) {
        return this.userService.getUserById(id);
    }

    @PatchMapping("/{id}")
    public String updateUserProfile(@PathVariable Long id, @Valid @RequestBody userDTO request) {
        this.userService.updateUser(id, request);
        return "User updated successfully";
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        this.userService.deleteUser(id);
        return "User deleted successfully";
    }

}
