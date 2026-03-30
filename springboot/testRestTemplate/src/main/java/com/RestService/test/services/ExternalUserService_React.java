package com.RestService.test.services;

import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;

import com.RestService.test.DTO.UserResponse;
import com.RestService.test.interfaceI.UserClient;

import lombok.extern.slf4j.Slf4j;
import reactor.core.publisher.Mono;
import tools.jackson.databind.ObjectMapper;

@Service
@Slf4j
public class ExternalUserService_React {
    @Autowired
    UserClient userClient;
    private final WebClient webClient;

    public ExternalUserService_React(WebClient webClient) {
        this.webClient = webClient;
    }

    public UserResponse getUserById(Long id) {
        return webClient.get()
                .uri("/users/{id}", id)
                .retrieve()
                // ถ้า API ปลายทางพัง (4xx หรือ 5xx) ให้จัดการตรงนี้
                .onStatus(HttpStatusCode::is4xxClientError, response -> {
                    throw new RuntimeException("ไม่พบข้อมูลผู้ใช้ไอดี: " + id);
                })
                .onStatus(HttpStatusCode::is5xxServerError, response -> {
                    throw new RuntimeException("ระบบปลายทางขัดข้อง กรุณาลองใหม่ภายหลัง");
                })
                .bodyToMono(UserResponse.class).block();
    }

    public UserResponse createNewUser(UserResponse newUser) {
        return webClient.post()
                .uri("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(newUser) // ส่ง Object เข้าไปเลย Spring จะแปลงเป็น JSON ให้เอง
                .retrieve()
                .onStatus(HttpStatusCode::is4xxClientError, response -> {
                    System.out.println("Error 4xx");
                    throw new RuntimeException("ไม่สามารถสร้างข้อมูลผู้ใช้ได้");
                })
                .bodyToMono(UserResponse.class).block();
    }

    public Mono<Map<String, Object>> createNewUser2(UserResponse newUser) {
        ObjectMapper mapper = new ObjectMapper();

        UserResponse user1 = mapper.convertValue(newUser, UserResponse.class);
        UserResponse user2 = mapper.convertValue(newUser, UserResponse.class);

        user1.setUsername("101L");
        user2.setUsername("102L");
        Mono<UserResponse> response = webClient.post()
                .uri("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(user1) // ส่ง Object เข้าไปเลย Spring จะแปลงเป็น JSON ให้เอง
                .retrieve()
                .onStatus(HttpStatusCode::is4xxClientError, res -> {
                    throw new RuntimeException("ไม่สามารถสร้างข้อมูลผู้ใช้ได้");
                })
                .bodyToMono(UserResponse.class);
        Mono<UserResponse> response2 = webClient.post()
                .uri("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(user2) // ส่ง Object เข้าไปเลย Spring จะแปลงเป็น JSON ให้เอง
                .retrieve()
                .onStatus(HttpStatusCode::is4xxClientError, res -> {
                    return Mono.error(new RuntimeException());
                })
                .bodyToMono(UserResponse.class);
        return Mono.zip(response, response2).map(t -> {
            Map<String, Object> result = new HashMap<>();
            result.put("user1", t.getT1());
            result.put("user2", t.getT2());
            return result;
        });
    }

    public UserResponse createNewUser3(Long id) {
        return userClient.getUser(id);
    }

    public UserResponse createNewUser4(UserResponse newUser) {
        return userClient.createUser(newUser);
    }
}