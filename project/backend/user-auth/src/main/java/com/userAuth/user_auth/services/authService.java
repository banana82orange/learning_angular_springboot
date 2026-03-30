package com.userAuth.user_auth.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.userAuth.user_auth.DTO.User;
import com.userAuth.user_auth.domain.UserDomain;
import com.userAuth.user_auth.exception.business.BusinessException;
import com.userAuth.user_auth.repository.userRepository;
import com.userAuth.user_auth.utils.JwtUtils;

@Service
public class authService {
    @Autowired
    private userRepository userRepository;
    @Autowired
    private BCryptPasswordEncoder encoder;
    @Autowired
    private JwtUtils jwtUtils;

    public authService(userRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String register(User user) {
        UserDomain userDomain = new UserDomain(user.getUsername(), user.getEmail(),
                encoder.encode(user.getPassword()));
        userRepository.register(userDomain);
        return "OK";
    }

    public User login(User user) {
        UserDomain userDomain = new UserDomain(user.getUsername(), user.getEmail(), user.getPassword());
        UserDomain userDomainDetail = userRepository.getuserByUsernameOrEmail(userDomain);
        if (userDomainDetail == null) {
            throw new BusinessException("AUTH_ERROR", "User not found or Invalid password");
        }
        if (encoder.matches(user.getPassword(), userDomainDetail.getPassword())) {
            String token = jwtUtils.generateToken(userDomainDetail.getUsername(), userDomainDetail.getRole());
            user.setToken(token);
            user.setRole(userDomainDetail.getRole());
            return user;
        }
        throw new BusinessException("AUTH_ERROR", "User not found or Invalid password");
    }

    public String updateuser(int id, User user) {
        UserDomain userDomain = new UserDomain(user.getUsername(), user.getEmail(),
                encoder.encode(user.getPassword()));
        userRepository.updateuser(id, userDomain);
        return "OK";
    }

    public User getuser(int id) {
        UserDomain userDomain = userRepository.getuser(id);
        if (userDomain == null) {
            throw new BusinessException("AUTH_ERROR", "User not found");
        }
        User user = new User();
        user.setUsername(userDomain.getUsername());
        user.setEmail(userDomain.getEmail());
        user.setRole(userDomain.getRole());
        return user;
    }

    public List<User> getuserBypaging(int page, int size) {
        List<UserDomain> userDomainList = userRepository.getuserBypaging(page, size);
        List<User> userList = new ArrayList<>();
        for (UserDomain userDomain : userDomainList) {
            User user = new User();
            user.setUsername(userDomain.getUsername());
            user.setEmail(userDomain.getEmail());
            user.setRole(userDomain.getRole());
            userList.add(user);
        }
        return userList;
    }

    public String deleteuser(int id) {
        int result = userRepository.deleteuser(id);
        if (result == 0) {
            throw new BusinessException("AUTH_ERROR", "User not found");
        }
        return "OK";
    }

    public String health() {
        return "OK";
    }

}
