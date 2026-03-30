package com.RestService.test.interfaceI;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.service.annotation.GetExchange;
import org.springframework.web.service.annotation.PostExchange;

import com.RestService.test.DTO.UserResponse;

public interface UserClient {
    @GetExchange("/users/{id}")
    UserResponse getUser(@PathVariable Long id);

    @PostExchange("/users")
    UserResponse createUser(@RequestBody UserResponse user);
}
