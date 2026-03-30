package com.example.demo;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // ปิด CSRF
                .authorizeHttpRequests(auth -> auth
                        // .requestMatchers("/", "/home", "/order/**", "/api/auth/register")
                        // .requestMatchers("/**")
                        // .requestMatchers("/api/auth/**").permitAll()
                        // .requestMatchers("/api/user/**").permitAll()
                        // .requestMatchers("/admin/**").hasRole("ADMIN")
                        .anyRequest().permitAll() // อนุญาต "ทุกอย่าง" ไม่ต้อง Login เลย
                )
                .headers(headers -> headers.frameOptions(frame -> frame.disable()));

        return http.build();
    }

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}