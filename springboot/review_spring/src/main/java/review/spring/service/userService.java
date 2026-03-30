package review.spring.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import review.spring.DTO.userDTO;
import review.spring.domain.userDomain;
import review.spring.repository.userRepository;
import review2.spring.service.bananaService;

@Service
public class userService {

    @Autowired
    private userRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private bananaService bananaService;

    @Value("${app.name}")
    private String appName;

    public String register(userDTO user) {

        userDomain userDomain = new userDomain(user.getUsername(), user.getEmail(),
                passwordEncoder.encode(user.getPassword()));
        this.userRepository.createUser(userDomain);
        return "register";
    }

    public String login(userDTO user) {
        userDomain userDomain = this.userRepository.findByUsernameOrEmail(user.getUsername(), user.getEmail());
        if (userDomain == null) {
            throw new RuntimeException("user not found");
        }
        if (userDomain.getPassword().equals(user.getPassword())) {
            return "login";
        }
        return "login";
    }

    public String updateUser(int id, userDTO user) {
        userDomain userDomain = new userDomain(user.getUsername(), user.getEmail(), user.getPassword());
        this.userRepository.updateUser(userDomain);
        return "update";
    }

    public String deleteUser(int id) {
        this.userRepository.deleteUser(id);
        return "delete";
    }

    public List<userDomain> findByPaging(int limit, int offset) {
        return this.userRepository.findByPaging(limit, offset);
    }

    public userDTO findById(int id) {
        userDomain userDomain = this.userRepository.findById(id);
        System.out.println(userDomain);
        userDTO userDTO = new userDTO();
        userDTO.setId(userDomain.getId());
        userDTO.setUsername(userDomain.getUsername());
        userDTO.setEmail(userDomain.getEmail());
        userDTO.setRole(userDomain.getRole());
        return userDTO;
    }

    public String testAppConfig() {
        String result = "";
        result += appName + " ";
        result += bananaService.banana();
        return result;
    }
}
