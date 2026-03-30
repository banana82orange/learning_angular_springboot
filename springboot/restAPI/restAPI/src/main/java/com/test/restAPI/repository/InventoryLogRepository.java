package com.test.restAPI.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class InventoryLogRepository {
    @Autowired
    private JdbcTemplate jdbcTemplate;

    private static final String INSERT_LOG_SQL = """
            INSERT INTO inventory_log (product_id, action_type, quantity, remarks)
            VALUES (?, ?, ?, ?)
            """;

    public void saveLog(Long productId, String type, int qty, String remarks) {
        jdbcTemplate.update(INSERT_LOG_SQL, productId, type, qty, remarks);
    }
}