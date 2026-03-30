package com.userAuth.user_auth.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.userAuth.user_auth.domain.UserDomain;

@Repository
public class userRepository {
    @Autowired
    private JdbcTemplate primaryJdbcTemplate;

    // public userRepository(JdbcTemplate primaryJdbcTemplate) {
    // this.primaryJdbcTemplate = primaryJdbcTemplate;
    // }

    public String register(UserDomain user) {
        String sql = "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)";
        primaryJdbcTemplate.update(sql, user.getUsername(), user.getEmail(), user.getPassword(), user.getRole());
        return "OK";
    }

    public UserDomain getuserByUsernameOrEmail(UserDomain user) {

        String sql = "SELECT id,username,email,password,role FROM users WHERE username = ? or email = ?";

        List<UserDomain> userDomainList = primaryJdbcTemplate.query(sql,
                (rs, rowNum) -> {
                    UserDomain userDomain = new UserDomain(
                            rs.getString("username"),
                            rs.getString("email"),
                            rs.getString("password"));
                    userDomain.setId(rs.getInt("id"));
                    userDomain.setRole(rs.getString("role"));
                    return userDomain;
                }, user.getUsername(), user.getEmail());
        if (userDomainList.isEmpty()) {
            return null;
        }
        return userDomainList.get(0);
    }

    public String updateuser(int id, UserDomain user) {
        String sql = "UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?";
        primaryJdbcTemplate.update(sql, user.getUsername(), user.getEmail(), user.getPassword(), id);
        return "OK";
    }

    public UserDomain getuser(int id) {
        String sql = "SELECT * FROM users WHERE id = ?";
        List<UserDomain> userDomainList = primaryJdbcTemplate.query(sql, (rs, rowNum) -> {
            UserDomain userDomain = new UserDomain(
                    rs.getString("username"),
                    rs.getString("email"),
                    null);
            userDomain.setId(rs.getInt("id"));
            userDomain.setRole(rs.getString("role"));
            return userDomain;
        }, id);
        if (userDomainList.isEmpty()) {
            return null;
        }
        return userDomainList.get(0);
    }

    public List<UserDomain> getuserBypaging(int page, int size) {
        String sql = "SELECT * FROM users LIMIT ? OFFSET ?";
        return primaryJdbcTemplate.query(sql, (rs, rowNum) -> {
            UserDomain userDomain = new UserDomain(
                    rs.getString("username"),
                    rs.getString("email"),
                    null);
            userDomain.setId(rs.getInt("id"));
            userDomain.setRole(rs.getString("role"));
            return userDomain;
        }, size, (page - 1) * size);
    }

    public int deleteuser(int id) {
        String sql = "DELETE FROM users WHERE id = ?";
        return primaryJdbcTemplate.update(sql, id);
    }

}
