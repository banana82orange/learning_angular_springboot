package com.example.demo.domain;

import java.sql.Date;

import org.springframework.beans.factory.annotation.Autowired;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class userDomain {
    private Long id;
    private String name;
    private String email;
    private String password;
    private String role;
    private Date createDate;
    private Date updateDate;

    public userDomain(String name, String email, String password) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = "USER";
        this.createDate = new Date(System.currentTimeMillis());
        this.updateDate = new Date(System.currentTimeMillis());
    }

}
