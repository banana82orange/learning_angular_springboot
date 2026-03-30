package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.DTO.userDTO;
import com.example.demo.domain.userDomain;
import com.example.demo.repository.IUserRepo;

import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;

@Service
public class authService {
    @Autowired
    private IUserRepo userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private static final Logger logger = LogManager.getLogger(authService.class);

    public authService(BCryptPasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    public List<userDomain> findAll() {
        return userRepository.getAllUser();
    }

    public void deleteUser(Long id) {
        userRepository.deleteUser(id);
    }

    public userDomain saveUser(userDTO user) {
        if (userRepository.findByEmail(user.getEmail()) != null) {
            throw new RuntimeException("User already exists");
        }
        userDomain userDomain = new userDomain(user.getName(), user.getEmail(), user.getPassword());
        String hashedPassword = this.passwordEncoder.encode(user.getPassword());
        userDomain.setPassword(hashedPassword);
        userRepository.addUser(userDomain);
        return userDomain;
    }

    public String login(userDTO user) {
        // check username
        userDomain userDomain = userRepository.findByEmail(user.getEmail());
        if (userDomain == null) {
            throw new RuntimeException("User or Password is not correct");
        }
        // compare password with passwordhash
        if (passwordEncoder.matches(user.getPassword(), userDomain.getPassword())) {
            return "login";
        } else {
            throw new RuntimeException("User or Password is not correct");
        }
    }

    public String register(userDTO user) {

        return "login";
    }

}
