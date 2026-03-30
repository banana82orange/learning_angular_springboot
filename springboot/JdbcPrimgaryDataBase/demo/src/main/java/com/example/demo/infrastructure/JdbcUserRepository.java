package com.example.demo.infrastructure;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.demo.domain.userDomain;
import com.example.demo.repository.IUserRepo;

@Repository
public class JdbcUserRepository implements IUserRepo {
    private final JdbcTemplate jdbcTemplate;

    // ระบุว่าจะใช้ตัว Primary
    public JdbcUserRepository(@Qualifier("primaryJdbcTemplate") JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;

    }

    @Override
    public List<userDomain> getAllUser() {
        String sql = "SELECT * FROM users";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            userDomain user = new userDomain();
            user.setId(rs.getLong("id"));
            user.setName(rs.getString("name"));
            user.setEmail(rs.getString("email"));
            user.setPassword(rs.getString("password"));
            user.setRole(rs.getString("role"));
            user.setCreateDate(rs.getDate("create_date"));
            user.setUpdateDate(rs.getDate("update_date"));
            return user;
        });
    }

    @Override
    public userDomain getUserById(Long id) {
        String sql = "SELECT * FROM users WHERE id = ?";

        return jdbcTemplate.query(sql, ps -> ps.setLong(1, id), rs ->

        {
            if (rs.next()) {
                userDomain user = new userDomain();
                user.setId(rs.getLong("id"));
                user.setName(rs.getString("name"));
                user.setEmail(rs.getString("email"));
                user.setPassword(rs.getString("password"));
                user.setRole(rs.getString("role"));
                user.setCreateDate(rs.getDate("create_date"));
                user.setUpdateDate(rs.getDate("update_date"));
                return user;
            }
            return null; // หรือ throw custom exception ถ้าไม่พบข้อมูล
        });
    }

    @Override
    public userDomain findByEmail(String email) {
        String sql = "SELECT * FROM users WHERE email = ?";
        return jdbcTemplate.query(sql, ps -> ps.setString(1, email), rs -> {
            if (rs.next()) {
                userDomain user = new userDomain();
                user.setId(rs.getLong("id"));
                user.setName(rs.getString("name"));
                user.setEmail(rs.getString("email"));
                user.setPassword(rs.getString("password"));
                user.setRole(rs.getString("role"));
                user.setCreateDate(rs.getDate("create_date"));
                user.setUpdateDate(rs.getDate("update_date"));
                return user;
            }
            return null; // หรือ throw custom exception ถ้าไม่พบข้อมูล
        });
    }

    @Override
    public void addUser(userDomain user) {
        String sql = "INSERT INTO users (name, email, password, role, create_date, update_date) VALUES (?, ?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, user.getName(), user.getEmail(), user.getPassword(), user.getRole(),
                user.getCreateDate(), user.getUpdateDate());
    }

    @Override
    public void updateUser(Long id, userDomain user) {
        String sql = "UPDATE users SET name = ?, email = ?, password = ?, role = ?, create_date = ?, update_date = ? WHERE id = ?";
        jdbcTemplate.update(sql, user.getName(), user.getEmail(), user.getPassword(), user.getRole(),
                user.getCreateDate(), user.getUpdateDate(), id);
    }

    @Override
    public void deleteUser(Long id) {
        String sql = "DELETE FROM users WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }

}
