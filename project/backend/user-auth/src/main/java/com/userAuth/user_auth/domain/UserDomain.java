package com.userAuth.user_auth.domain;

import lombok.Data;

@Data
public class UserDomain {
    private int id;
    private String username;
    private String email;
    private String password;
    private String role;

    public UserDomain(String username, String email, String password) {
        this.username = username;
        this.email = email;
        this.password = password;
        this.role = "USER";
    }
}
