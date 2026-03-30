package com.example.demo.repository;

import java.util.List;

import com.example.demo.domain.userDomain;

public interface IUserRepo {
    List<userDomain> getAllUser();

    userDomain getUserById(Long id);

    userDomain findByEmail(String email);

    void addUser(userDomain user);

    void updateUser(Long id, userDomain user);

    void deleteUser(Long id);
}
