package com.userAuth.user_auth.utils;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.userAuth.user_auth.DTO.response.ApiResponse;

public class ResponseUtil {

    public static <T> ResponseEntity<ApiResponse<T>> success(T data, String message) {
        return ResponseEntity.ok(
                new ApiResponse<>(true, "SUCCESS", message, data));
    }

    public static <T> ResponseEntity<ApiResponse<T>> success(T data) {
        return success(data, "Operation successful");
    }

    public static <T> ResponseEntity<ApiResponse<T>> created(T data, String message) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(true, "CREATED", message, data));
    }

    public static <T> ResponseEntity<ApiResponse<T>> created(T data) {
        return created(data, "Resource created successfully");
    }

    public static <T> ResponseEntity<ApiResponse<T>> noContent() {
        return ResponseEntity.noContent().build();
    }

    public static <T> ResponseEntity<ApiResponse<T>> error(String code, String message, HttpStatus status) {
        return ResponseEntity.status(status)
                .body(new ApiResponse<>(false, code, message, null));
    }

    public static <T> ResponseEntity<ApiResponse<T>> error(String code, String message) {
        return error(code, message, HttpStatus.BAD_REQUEST);
    }
}
