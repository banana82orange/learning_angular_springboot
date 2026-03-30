package review.spring.repository;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import review.spring.domain.userDomain;

@Repository
public class userRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private String CREATE_USER = "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)";
    private String FIND_BY_USERNAME_OR_EMAIL = "SELECT * FROM users WHERE username = ? OR email = ?";
    private String SELECT_USER = "SELECT * FROM users WHERE id = ?";
    private String SELECT_USER_BY_PAGING = "SELECT * FROM users LIMIT ? OFFSET ?";
    private String UPDATE_USER = "UPDATE users SET username = ?, email = ?, password = ?, role = ? WHERE id = ?";
    private String DELETE_USER = "DELETE FROM users WHERE id = ?";

    public int createUser(userDomain user) {
        return this.jdbcTemplate.update(CREATE_USER, user.getUsername(), user.getEmail(), user.getPassword(),
                user.getRole());
    }

    public userDomain findByUsernameOrEmail(String username, String email) {
        return this.jdbcTemplate.query(FIND_BY_USERNAME_OR_EMAIL, (rs) -> {
            if (rs.next()) {
                userDomain user = new userDomain(
                        rs.getString("username"),
                        rs.getString("email"),
                        rs.getString("password"));
                user.setId(rs.getInt("id"));
                user.setRole(rs.getString("role"));
                return user;
            }
            return null;
        }, username, email);
    }

    public int updateUser(userDomain user) {
        return this.jdbcTemplate.update(UPDATE_USER, user.getUsername(), user.getEmail(), user.getPassword(),
                user.getRole(), user.getId());
    }

    public userDomain findById(int id) {
        return this.jdbcTemplate.query(SELECT_USER, (rs) -> {
            if (rs.next()) {
                userDomain user = new userDomain(
                        rs.getString("username"),
                        rs.getString("email"),
                        rs.getString("password"));
                user.setId(rs.getInt("id"));
                user.setRole(rs.getString("role"));
                return user;
            }
            return null;
        }, id);
    }

    public List<userDomain> findByPaging(int limit, int offset) {
        return this.jdbcTemplate.query(SELECT_USER_BY_PAGING, (rs) -> {
            List<userDomain> users = new ArrayList<>();
            while (rs.next()) {
                userDomain user = new userDomain(
                        rs.getString("username"),
                        rs.getString("email"),
                        rs.getString("password"));
                user.setId(rs.getInt("id"));
                user.setRole(rs.getString("role"));
                users.add(user);
            }
            return users;
        }, limit, offset);
    }

    public int deleteUser(int id) {
        return this.jdbcTemplate.update(DELETE_USER, id);
    }
}
