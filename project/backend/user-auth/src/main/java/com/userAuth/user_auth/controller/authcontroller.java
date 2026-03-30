package com.userAuth.user_auth.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.userAuth.user_auth.DTO.User;
import com.userAuth.user_auth.DTO.response.ApiResponse;
import com.userAuth.user_auth.services.authService;
import com.userAuth.user_auth.utils.ResponseUtil;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/auth")
public class authcontroller {

    @Autowired
    private authService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<String>> register(@Valid @RequestBody User user) {
        authService.register(user);
        return ResponseUtil.success(null, "สมัครสมาชิกสำเร็จ");
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<User>> login(@Valid @RequestBody User user) {
        return ResponseUtil.success(authService.login(user), "เข้าสู่ระบบสำเร็จ");
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> updateuser(@PathVariable("id") int id, @Valid @RequestBody User user) {
        authService.updateuser(id, user);
        return ResponseUtil.noContent();
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<User>> profile() {
        return ResponseUtil.success(null, "ดึงข้อมูลสำเร็จ");
        // return ResponseUtil.success(authService.getuserProfile(), "ดึงข้อมูลสำเร็จ");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<User>> getuser(@PathVariable("id") int id) {
        return ResponseUtil.success(authService.getuser(id), "ดึงข้อมูลสำเร็จ");
    }

    @GetMapping("/")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<User>>> getuserBypaging(
            @RequestParam(value = "page", defaultValue = "1") int page,
            @RequestParam(value = "size", defaultValue = "10") int size) {
        return ResponseUtil.success(authService.getuserBypaging(page, size), "ดึงข้อมูลสำเร็จ");
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteuser(@PathVariable("id") int id) {
        return ResponseUtil.success(authService.deleteuser(id), "ลบข้อมูลสำเร็จ");
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health() {
        return ResponseUtil.noContent();
    }
}
