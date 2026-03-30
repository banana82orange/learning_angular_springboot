package com.RestService.test.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.RestService.test.DTO.UserResponse;
import com.RestService.test.services.ExternalUserService;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final ExternalUserService userService;

    public UserController(ExternalUserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<UserResponse> createNewUser(@RequestBody UserResponse newUser) {
        System.out.println("Controller: " + newUser);
        return ResponseEntity.ok(userService.createNewUser(newUser));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getInfo(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }
}