package com.example.demo.DTO;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class userDTO {

    @NotBlank(message = "username is required")
    @Size(min = 8, max = 50)
    private String name;

    @NotBlank(message = "email is required")
    @Email(message = "email is invalid")
    private String email;

    @NotBlank(message = "password is required")
    @Size(min = 8, max = 50)
    private String password;
}
