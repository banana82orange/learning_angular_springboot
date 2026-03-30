package review.spring.DTO;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class userDTO {
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private int id;

    @NotBlank(message = "username is required")
    @Size(min = 3, max = 20, message = "username must be at least 3 characters")
    private String username;

    @NotBlank(message = "email is required")
    @Email(message = "email is invalid")
    private String email;

    @NotBlank(message = "password is required")
    @Size(min = 8, max = 20, message = "password must be at least 8 characters")
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String password;

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private String role;
}
