package com.RestService.test.services;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.RestService.test.DTO.UserResponse;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class ExternalUserService_Rest {

    private final RestTemplate restTemplate;

    public ExternalUserService_Rest(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public UserResponse getUserById(Long id) {
        try {
            UserResponse obj = restTemplate.getForObject("/users/{id}", UserResponse.class, id);
            return obj;
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            return null;
        }
    }

    public UserResponse createNewUser(UserResponse newUser) {
        return restTemplate.postForObject("/users", newUser, UserResponse.class);
    }

}