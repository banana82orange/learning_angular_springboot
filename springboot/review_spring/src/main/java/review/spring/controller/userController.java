package review.spring.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import review.spring.DTO.userDTO;
import review.spring.DTO.response.ApiResponse;
import review.spring.service.userService;
import review.spring.utils.ResponseUtil;

@RestController
@RequestMapping("/api/v1/auth")
public class userController {

    @Autowired
    private userService userService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<userDTO>> register(@Valid @RequestBody userDTO user) {
        this.userService.register(user);
        return ResponseUtil.success(user, "User created successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<String>> login(@Valid @RequestBody userDTO user) {
        String token = this.userService.login(user);
        return ResponseUtil.success(token, "User logged in successfully");
    }

    @GetMapping("/{id}")
    public userDTO getUser(@PathVariable("id") int id) {
        return this.userService.findById(id);
    }

    @PatchMapping("/user/{id}")
    public String updateUser(@PathVariable("id") int id, @Valid @RequestBody userDTO user) {
        return this.userService.updateUser(id, user);
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable("id") int id) {
        return this.userService.deleteUser(id);
    }

    @GetMapping("/test")
    public String testAppConfig() {
        return this.userService.testAppConfig();
    }

}
