package com.userAuth.user_auth.utils;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtils {
    private String secret = "your_very_secret_key_that_is_long_enough_12345";
    private long expiration = 86400000; // 1 วัน

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(secret.getBytes());

    }

    public String generateToken(String username, String role) {
        return Jwts.builder()
                .setSubject(username)
                .claim("role", role)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(Keys.hmacShaKeyFor(secret.getBytes()), SignatureAlgorithm.HS256)
                .compact();
    }

    public Claims extractAllClaims(String token) {
        return Jwts.parser()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    // 2. ดึง Username (Subject)
    public String extractUsername(String token) {
        return extractAllClaims(token).getSubject();
    }

    // 3. ดึง Role ที่เราใส่ไว้ตอน Encode
    public String extractRole(String token) {
        return extractAllClaims(token).get("role", String.class);
    }

    // 4. เช็คว่า Token หมดอายุหรือยัง
    public boolean isTokenExpired(String token) {
        return extractAllClaims(token).getExpiration().before(new Date());
    }

    // 5. ตรวจสอบความถูกต้องของ Token (เบื้องต้น)
    public boolean validateToken(String token, String username) {
        final String extractedUsername = extractUsername(token);
        return (extractedUsername.equals(username) && !isTokenExpired(token));
    }
}
