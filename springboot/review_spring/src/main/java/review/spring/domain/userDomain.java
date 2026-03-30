package review.spring.domain;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class userDomain {
    private int id;
    private String username;
    private String email;
    private String password;
    private String role;
    private String created_at;

    public userDomain(String username, String email, String password) {
        this.username = username;
        this.email = email;
        this.password = password;
        this.role = enumRole.USER.name();
        this.created_at = LocalDateTime.now().toString();
    }
}
