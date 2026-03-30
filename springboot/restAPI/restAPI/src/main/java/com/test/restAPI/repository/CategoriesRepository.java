package com.test.restAPI.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.test.restAPI.domain.Category;

import java.util.List;

@Repository
public class CategoriesRepository {
    @Autowired
    private JdbcTemplate jdbcTemplate;

    private static final String FIND_BY_ID_SQL = """
            SELECT * FROM categories WHERE id = :id
            """;
    private static final String FIND_ALL_SQL = """
            SELECT * FROM categories
            """;
    private static final String CREATE_SQL = """
            INSERT INTO categories (name) VALUES (?)
            """;

    public void create(Category category) {
        jdbcTemplate.update(CREATE_SQL, category.getName());
    }

    public Category findById(Long id) {
        return jdbcTemplate.queryForObject(FIND_BY_ID_SQL, new BeanPropertyRowMapper<>(Category.class), id);
    }

    public List<Category> findAll() {
        return jdbcTemplate.query(FIND_ALL_SQL, new BeanPropertyRowMapper<>(Category.class));
    }
}
