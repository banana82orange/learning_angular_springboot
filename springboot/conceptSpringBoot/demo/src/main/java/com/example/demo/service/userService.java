package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DTO.userDTO;
import com.example.demo.domain.userDomain;
import com.example.demo.repository.IUserRepo;

@Service
public class userService {
    private final IUserRepo userRepo;

    public userService(IUserRepo userRepo) {
        this.userRepo = userRepo;
    }

    public List<userDomain> getAllUser() {
        return userRepo.getAllUser();
    }

    public userDomain getUserById(Long id) {
        return userRepo.getUserById(id);
    }

    public void addUser(userDTO user) {
        userDomain userDomain = new userDomain();
        userDomain.setName(user.getName());
        userDomain.setEmail(user.getEmail());
        userDomain.setPassword(user.getPassword());

        userRepo.addUser(userDomain);
    }

    public void updateUser(Long id, userDTO user) {
        userDomain userDomain = new userDomain();
        userDomain.setName(user.getName());
        userDomain.setEmail(user.getEmail());
        userDomain.setPassword(user.getPassword());
        userRepo.updateUser(id, userDomain);
    }

    public void deleteUser(Long id) {
        userRepo.deleteUser(id);
    }
}
