package com.Tasks.Tasks.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Tasks.Tasks.services.userService;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api")
@Slf4j
public class userController {

    @Autowired
    private userService userService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody String email) {
        // 1. บันทึกลง DB (สมมติว่าทำเสร็จแล้ว)
        System.out.println("User registered: " + email);

        // 2. เรียก Async Method (จะรันเบื้องหลังทันที)
        userService.sendWelcomeEmail(email).thenAccept(status -> {
            // เมื่อจ่ายเงินเสร็จ (Async) ให้ส่งเมลต่อทันที (Async)
            userService.sendEmail(status);
        })
                .exceptionally(ex -> {
                    // ถ้าขั้นตอนไหนพัง (เช่น จ่ายเงินล้มเหลว) จะตกมาที่นี่
                    log.error("Chain failed: " + ex.getMessage());
                    return null;
                });
        ;

        // 3. ส่ง Response กลับทันที ไม่ต้องรอ Email ส่งเสร็จ
        return ResponseEntity.ok("Registration successful! You will receive an email shortly.");
    }
}
