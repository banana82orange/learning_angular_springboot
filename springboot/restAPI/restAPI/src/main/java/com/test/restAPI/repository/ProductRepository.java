package com.test.restAPI.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.test.restAPI.domain.Product;

import java.util.List;

@Repository
public class ProductRepository {
    @Autowired
    private JdbcTemplate jdbcTemplate;

    private static final String UPDATE_STOCK_SQL = """
            UPDATE products
            SET stock = stock + ?
            WHERE id = ?
            """;
    private static final String FIND_BY_ID_SQL = """
            SELECT * FROM products WHERE id = ?
            """;
    private static final String CREATE_SQL = """
            INSERT INTO products (name, price, stock, image_name, category_id) VALUES (?, ?, ?, ?, ?)
            """;
    private static final String FIND_ALL_SQL = """
            SELECT * FROM products
            """;
    private static final String UPDATE_SQL = """
            UPDATE products
            SET name = ?, price = ?, stock = ?, image_name = ?, category_id = ?
            WHERE id = ?
            """;

    private static final String DELETE_SQL = """
            DELETE FROM products WHERE id = ?
            """;

    public void create(Product product) {
        jdbcTemplate.update(CREATE_SQL, product.getName(), product.getPrice(), product.getStock(),
                product.getImageName(), product.getCategoryId());
    }

    public Product findById(Long id) {
        return jdbcTemplate.query(FIND_BY_ID_SQL, ps -> ps.setLong(1, id),
                rs -> {
                    if (rs.next()) {
                        return new BeanPropertyRowMapper<>(Product.class).mapRow(rs, 0);
                    }
                    return null;
                });
    }

    public List<Product> findAll() {
        return jdbcTemplate.query(FIND_ALL_SQL, new BeanPropertyRowMapper<>(Product.class));
    }

    public void updateStock(Long id, int amount) {
        jdbcTemplate.update(UPDATE_STOCK_SQL, amount, id);
    }

    public void update(Product product) {
        jdbcTemplate.update(UPDATE_SQL, product.getName(), product.getPrice(), product.getStock(),
                product.getImageName(), product.getCategoryId(), product.getId());
    }

    public void delete(Long id) {
        jdbcTemplate.update(DELETE_SQL, id);
    }
}