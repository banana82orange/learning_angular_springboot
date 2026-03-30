package com.RestService.test.services;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;

import com.RestService.test.DTO.UserResponse;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class ExternalUserService {

    private final RestClient restClient;

    public ExternalUserService(RestClient restClient) {
        this.restClient = restClient;
    }

    public UserResponse getUserById(Long id) {
        return restClient.get()
                .uri("/users/{id}", id)
                .retrieve()
                // ถ้า API ปลายทางพัง (4xx หรือ 5xx) ให้จัดการตรงนี้
                .onStatus(HttpStatusCode::is4xxClientError, (request, response) -> {
                    throw new RuntimeException("ไม่พบข้อมูลผู้ใช้ไอดี: " + id);
                })
                .onStatus(HttpStatusCode::is5xxServerError, (request, response) -> {
                    throw new RuntimeException("ระบบปลายทางขัดข้อง กรุณาลองใหม่ภายหลัง");
                })
                .body(UserResponse.class);
    }

    public UserResponse createNewUser(UserResponse newUser) {
        return restClient.post()
                .uri("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .body(newUser) // ส่ง Object เข้าไปเลย Spring จะแปลงเป็น JSON ให้เอง
                .retrieve()
                .onStatus(HttpStatusCode::is4xxClientError, (request, response) -> {
                    System.out.println("Error 4xx");
                    throw new RuntimeException("ไม่สามารถสร้างข้อมูลผู้ใช้ได้");
                })
                .body(UserResponse.class);
    }
}