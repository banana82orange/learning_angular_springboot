package com.RestService.test.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.RestService.test.DTO.UserResponse;
import com.RestService.test.services.ExternalUserService_React;

import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/v1/users_react")
public class UserController_react {

    private final ExternalUserService_React userService;

    public UserController_react(ExternalUserService_React userService) {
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

    @PostMapping("/double")
    public Mono<Map<String, Object>> createNewUser2(@RequestBody UserResponse newUser) {
        System.out.println("Controller: " + newUser);
        return userService.createNewUser2(newUser);
    }

    @PostMapping("/single")
    public UserResponse createNewUser3(@RequestBody UserResponse newUser) {
        System.out.println("Controller: " + newUser);
        return userService.createNewUser4(newUser);
    }

    @GetMapping("/single/{id}")
    public UserResponse createNewUser4(@PathVariable Long id) {
        return userService.createNewUser3(id);
    }
}