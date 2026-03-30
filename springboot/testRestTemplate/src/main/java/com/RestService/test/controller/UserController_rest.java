package com.RestService.test.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.RestService.test.DTO.UserResponse;
import com.RestService.test.services.ExternalUserService_Rest;

@RestController
@RequestMapping("/api/v1/users_rest")
public class UserController_rest {

    private final ExternalUserService_Rest userService;

    public UserController_rest(ExternalUserService_Rest userService) {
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